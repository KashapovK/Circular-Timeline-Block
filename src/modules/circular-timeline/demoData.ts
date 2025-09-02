import { TimelineData } from './types';

export const demoData: TimelineData = {
  segments: [
    {
      id: 't1',
      label: '2000-2005',
      number: 5,
      events: [
        { id: 'e1', title: 'Событие 1', description: 'Описание события 1' },
        { id: 'e2', title: 'Событие 2', description: 'Описание события 2' },
      ],
    },
    {
      id: 't2',
      label: '2006-2010',
      number: 3,
      events: [
        { id: 'e3', title: 'Событие 3', description: 'Описание события 3' },
        { id: 'e4', title: 'Событие 4', description: 'Описание события 4' },
      ],
    },
    {
      id: 't3',
      label: '2011-2015',
      number: 7,
      events: [
        { id: 'e5', title: 'Событие 5', description: 'Описание события 5' },
        { id: 'e6', title: 'Событие 6', description: 'Описание события 6' },
      ],
    },
    {
      id: 't4',
      label: '2016-2020',
      number: 4,
      events: [
        { id: 'e7', title: 'Событие 7', description: 'Описание события 7' },
        { id: 'e8', title: 'Событие 8', description: 'Описание события 8' },
      ],
    },
    {
      id: 't5',
      label: '2021-2023',
      number: 6,
      events: [
        { id: 'e9', title: 'Событие 9', description: 'Описание события 9' },
        { id: 'e10', title: 'Событие 10', description: 'Описание события 10' },
      ],
    },
    {
      id: 't6',
      label: '2024-2025',
      number: 2,
      events: [
        { id: 'e11', title: 'Событие 11', description: 'Описание события 11' },
      ],
    },
  ],
};
