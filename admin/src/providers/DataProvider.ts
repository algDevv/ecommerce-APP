import {
  fetchUtils,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  PaginationPayload,
  SortPayload,
} from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";
import { GetProductsResponse, ProductItem } from "../@types/dataprovider";

const apiUrl = "http://localhost:3000/api/v1";

const httpClient = (url: string, options: any = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: "application/json" });
  }

  const token = localStorage.getItem("auth_token");
  if (token) {
    options.headers.set("Authorization", `Bearer ${token}`);
  }

  return fetchUtils.fetchJson(url, options);
};

const baseProvider = simpleRestProvider(apiUrl, httpClient);

const DataProvider = {
  ...baseProvider,
  getList: async (
    resource: string,
    params: GetListParams,
  ): Promise<GetListResult> => {
    const pagination: PaginationPayload = params.pagination ?? {
      page: 1,
      perPage: 10,
    };
    const sort: SortPayload = params.sort ?? { field: "id", order: "ASC" };

    const page = pagination.page ?? 1;
    const perPage = pagination.perPage ?? 10;
    const field = sort.field ?? "id";
    const order = sort.order ?? "ASC";

    const query = new URLSearchParams({
      page: page.toString(),
      limit: perPage.toString(),
      sort: field,
      order,
    });

    const { json } = (await httpClient(
      `${apiUrl}/${resource}?${query.toString()}`,
    )) as { json: GetProductsResponse };

    return {
      data: json.data.map((item: ProductItem) => ({ ...item, id: item.slug })),
      total: json.total,
    };
  },
  getOne: async (
    resource: string,
    params: GetOneParams,
  ): Promise<GetOneResult> => {
    const slug: string = params.id;

    const { json } = await httpClient(`${apiUrl}/${resource}/${slug}`);

    return {
      data: {
        ...json,
        id: slug,
      },
    };
  },
};

export default DataProvider;
