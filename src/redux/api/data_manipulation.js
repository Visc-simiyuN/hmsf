import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { peopleApi } from "./datafetch";

export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://127.0.0.1:8000/",
  }),
  tagTypes: ["Company", "Person", "Store", "Products"],
  endpoints: (build) => ({
    updatePeople: build.mutation({
      query: (data) => ({
        url: `people/${data.id}`,
        method: "PATCH",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["Person"],
    }),
    createPeople: build.mutation({
      query: (data) => ({
        url: "people",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["Person"],
    }),

    // INVENTORY
    //add store
  }),
});

export const { useCreatePeopleMutation, useUpdatePeopleMutation } = postApi;
