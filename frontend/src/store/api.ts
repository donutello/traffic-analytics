import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Sensors', 'Anomalies', 'Series', 'Comparison'],
  endpoints: (builder) => ({
    getSensors: builder.query({
      query: (road: string) => `sensors?road=${road}`,
      providesTags: ['Sensors'],
    }),
    getAnomalies: builder.query({
      query: ({ road, from, to }: { road: string; from: string; to: string }) =>
        `anomalies?road=${road}&from=${from}&to=${to}`,
      providesTags: ['Anomalies'],
    }),
    getSeries: builder.query({
      query: ({
        sensor,
        from,
        to,
        granularity,
      }: {
        sensor: string;
        from: string;
        to: string;
        granularity: string;
      }) =>
        `series?sensor=${sensor}&from=${from}&to=${to}&granularity=${granularity}`,
      providesTags: ['Series'],
    }),
    getComparison: builder.query({
      query: ({ road, from, to }: { road: string; from: string; to: string }) =>
        `comparison?road=${road}&from=${from}&to=${to}`,
    }),
  }),
});

export const {
  useGetSensorsQuery,
  useGetAnomaliesQuery,
  useGetSeriesQuery,
  useGetComparisonQuery,
} = apiSlice;
