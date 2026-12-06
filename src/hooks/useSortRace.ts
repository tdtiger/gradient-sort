import { useCallback, useEffect, useRef, useState } from "react";

import { algorithms } from "../algorithms";
import { sortLanes } from "../data/sortLanes";
import { shuffle } from "../utils/shuffle";
import type { SortAlgorithm, SortId, SortState, SortStates } from "../types/sort";

type SortIterator = ReturnType<SortAlgorithm>;

function createState(input: readonly number[]): SortState{
    return{
        values: [...input], status: 'idle', comparisons: 0, writes: 0
    };
}

// 全てのソート手法領域に、同じ並びの配列を提供
function createStates(input: readonly number[]): SortStates{
    return Object.fromEntries(
        sortLanes.map((lane) => [
            lane.id, createState(input)
        ])
    ) as SortStates;
}

export function useSortRace(initialValues: readonly number[]){
    const [states, setStates] = useState<SortStates>(
        () => createStates(initialValues)
    );

    // タイマーや関数から最新状態を参照するための参照
    const statesRef = useRef(states);

    // 一括実行時に渡す共通の初期配置への参照
    const sharedInputRef = useRef([...initialValues]);

    const iteratorsRef = useRef<Partial<Record<SortId, SortIterator>>>({});

    // 一括実行時に作成されたジェネレータの参照
    const raceIteratorsRef = useRef<Partial<Record<SortId, SortIterator>>>({});
    
    const publish = useCallback((next: SortStates) => {
        statesRef.current = next;
        setStates(next);
    }, []);

    useEffect(() => {
        const operationsPerTick = 20;
        const intervalMs = 20;

        const timer = window.setInterval(() => {
            const next = { ...statesRef.current };
            let changed = false;

            for(const lane of sortLanes){
                const iterator = iteratorsRef.current[lane.id];
                if(!iterator){
                    continue;
                }

                changed = true;

                const laneState: SortState = {...next[lane.id]};

                try{
                    for(let i = 0; i < operationsPerTick; i++){
                        const step = iterator.next();

                        if(step.done === true){
                            delete iteratorsRef.current[lane.id];
                            laneState.status = 'done';
                            break;
                        }

                        const operation = step.value;

                        if(operation.type === 'compare'){
                            laneState.comparisons += 1;
                        }
                        else{
                            laneState.writes += 1;
                        }

                        if(operation.values !== undefined){
                            laneState.values = operation.values;
                        }
                    }
                }
                catch(error){
                    delete iteratorsRef.current[lane.id];
                    laneState.status = 'error';

                    console.error(`${lane.id}の実行に失敗`, error);
                }

                next[lane.id] = laneState;
            }

            const race = raceIteratorsRef.current;
            const raceBogo = race.bogo;

            if(raceBogo){
                if(iteratorsRef.current.bogo !== raceBogo){
                    raceIteratorsRef.current = {};
                }
                else{
                    const othersRunning = sortLanes.some((lane) => 
                        lane.id !== 'bogo' && race[lane.id] !== undefined && iteratorsRef.current[lane.id] === race[lane.id]
                    );

                    if(!othersRunning){
                        delete iteratorsRef.current.bogo;
                        raceIteratorsRef.current = {};

                        next.bogo = {...next.bogo, status: 'cutoff'};

                        changed = true;
                    }
                }
            }

            if(changed){
                publish(next);
            }
        }, intervalMs);

        return () => {
            window.clearInterval(timer);
            iteratorsRef.current = {};
            raceIteratorsRef.current = {};
        };
    }, [publish]);

    // 個別実行
    function run(id:SortId){
        const algorithm = algorithms[id];
        if(!algorithm || iteratorsRef.current[id]){
            return;
        }

        const current = statesRef.current;

        iteratorsRef.current[id] = algorithm(current[id].values);

        publish({
            ...current, [id]: { ...createState(current[id].values), status: 'running'}
        });
    }

    function stop(id: SortId){
        if(!iteratorsRef.current[id]){
            return;
        }

        delete iteratorsRef.current[id];

        const current = statesRef.current;

        publish({
            ...current, [id]: {...current[id], status: 'stopped'}
        });
    }

    function shuffleOne(id: SortId){
        delete iteratorsRef.current[id];

        const current = statesRef.current;

        publish({
            ...current, [id]: createState(shuffle(current[id].values))
        });
    }

    function runAll(){
        iteratorsRef.current = {};
        raceIteratorsRef.current = {};

        const next = createStates(sharedInputRef.current);

        for(const lane of sortLanes){
            const algorithm = algorithms[lane.id];
            if(!algorithm){
                continue;
            }

            iteratorsRef.current[lane.id] = algorithm(next[lane.id].values);

            next[lane.id].status = 'running';
        }

        const hasOtherSorts = sortLanes.some((lane) => 
            lane.id !== 'bogo' && iteratorsRef.current[lane.id] !== undefined
        );

        // 一括実行時ならボゴソートの打ち切りを有効
        if(iteratorsRef.current.bogo && hasOtherSorts){
            raceIteratorsRef.current = {...iteratorsRef.current};
        }

        publish(next);
    }

    function stopAll(){
        iteratorsRef.current = {};
        raceIteratorsRef.current = {};

        const next = {...statesRef.current};

        for(const lane of sortLanes){
            if(next[lane.id].status === 'running'){
                next[lane.id] = {...next[lane.id], status: 'stopped'};
            }
        }

        publish(next);
    }

    function shuffleAll(){
        iteratorsRef.current = {};
        raceIteratorsRef.current = {};

        sharedInputRef.current = shuffle(sharedInputRef.current);

        publish(createStates(sharedInputRef.current));
    }

    // 明度配列を作り直すときに呼び出される
    function resetValues(input: readonly number[]){
        iteratorsRef.current = {};
        raceIteratorsRef.current = {};

        sharedInputRef.current = [...input];

        publish(createStates(sharedInputRef.current));
    }

    return{
        states, run, stop, shuffleOne,
        runAll, stopAll, shuffleAll, resetValues
    };
}