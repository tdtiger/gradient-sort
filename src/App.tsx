import { useState } from 'react';
import {
  Button, Container, MantineProvider, Select, SimpleGrid, Stack, Title
} from '@mantine/core';
import '@mantine/core/styles.css';
import { IconArrowsShuffle, IconPlayerPlay, IconPlayerStop } from '@tabler/icons-react';

import { algorithms } from './algorithms';
import { createLightnessValues } from './utils/createLightnessValues';
import { shuffle } from './utils/shuffle';
import { sortLanes } from './data/sortLanes';
import SortPanel from './components/sortPanel';
import { useSortRace } from './hooks/useSortRace';

const INITIAL_VALUES = createLightnessValues(64);

export default function App() {
  const [elementCount, setElementCount] = useState(64);

  const {
    states, run, stop, shuffleOne, runAll, stopAll, shuffleAll, resetValues
  } = useSortRace(INITIAL_VALUES);

  function changeElementCount(value: string | null){
    if(value == null){
      return;
    }

    const count = Number(value);

    setElementCount(count);
    resetValues(shuffle(createLightnessValues(count)));    
  }
  
  return (
    <MantineProvider defaultColorScheme = "light">
      <Container fluid py = {8}>
        <Stack gap = {8}>
          <Title order = {1} size = "h3">Gradient Sort</Title>

          {/* ソート対象の要素数と制御のためのボタン群を配置する部分 */}
          <div style = {{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8}}>
            <div style = {{display: 'flex', alignItems: 'center', gap: 8}}>
              <label htmlFor = "element-count" style = {{fontSize: 14, whiteSpace: 'nowrap'}}>
                要素数
              </label>

              <Select 
                id = "element-count" value = {String(elementCount)} onChange = {changeElementCount}
                data = {[
                  {value: '16', label: '16個'}, {value: '32', label: '32個'}, {value: '64', label: '64個'},
                  {value: '128', label: '128個'}, {value: '256', label: '256個'}
                ]}
                allowDeselect = {false} size = "xs" w = {100} maw = "100%"
              />
            </div>

            <Button variant = "light" size = "xs" onClick = {shuffleAll} leftSection = {<IconArrowsShuffle size = {16} aria-hidden = "true"/>}>
              全体をシャッフル
            </Button>

            <Button size = "xs" onClick = {runAll} leftSection = {<IconPlayerPlay size = {16} aria-hidden = "true"/>}>
              全て同時実行
            </Button>

            <Button variant = "default" size = "xs" onClick = {stopAll} leftSection = {<IconPlayerStop size = {16} aria-hidden = "true"/>}>
              全て停止
            </Button>
          </div>

          {/* 各ソート手法のカードを表示する部分 */}
          <SimpleGrid cols = {{base: 1, sm: 2}} spacing = {16}>
            {sortLanes.map((lane) => (
              <SortPanel
                key = {lane.id} lane = {lane} values = {states[lane.id].values}
                status = {states[lane.id].status} canRun = {algorithms[lane.id] !== undefined}
                comparisons = {states[lane.id].comparisons} writes = {states[lane.id].writes}
                onRun = {() => run(lane.id)} onStop = {() => stop(lane.id)} onShuffle = {() => shuffleOne(lane.id)}
              />
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </MantineProvider>
  );
}