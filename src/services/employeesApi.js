import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiBaseUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:3001"
).replace(/\/$/, "");

export const employeesApi = createApi({
  reducerPath: "employeesApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${apiBaseUrl}/` }),
  endpoints: (builder) => ({
    getEmployees: builder.query({
      query: () => "employees",
    }),
  }),
});

export const { useGetEmployeesQuery } = employeesApi;
