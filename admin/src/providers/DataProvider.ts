import {
  CreateParams,
  CreateResult,
  fetchUtils,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  PaginationPayload,
  SortPayload,
  UpdateParams,
  UpdateResult,
} from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";
import {
  GetProductsResponse,
  GetUsersResponse,
  ProductItem,
} from "../@types/dataprovider";

type ProductParams = {
  name: string;
  scientific_name?: string;
  description?: string;
  price: number;
  picture?:
    | {
        rawFile?: File;
        src?: string;
      }
    | string
    | null;
  species?: string;
  planting_country?: string;
  stock?: number;
};

const apiUrl = "http://localhost:3000/api/v1";

const httpClient = (url: string, options: any = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: "application/json" });
  }

  const token = localStorage.getItem("auth_token");
  if (token) {
    options.headers.set("Authorization", `Bearer ${token}`);
    options.headers.set("X-Client-Type", "admin");
  }

  return fetchUtils.fetchJson(url, options);
};

const baseProvider = simpleRestProvider(apiUrl, httpClient);

const createProductFormData = (
  params:
    | CreateParams<ProductParams>
    | UpdateParams<ProductParams & { id: string }>,
): FormData => {
  const formData = new FormData();

  // Gestion de l'image
  const pictureValue = params.data.picture;

  if (
    typeof pictureValue === "object" &&
    pictureValue !== null &&
    "rawFile" in pictureValue &&
    pictureValue.rawFile instanceof File
  ) {
    // Cas 1 : Nouvelle image uploadée
    formData.append("picture", pictureValue.rawFile);
  } else if ("id" in params && params.id) {
    // Mode édition : envoyer explicitement l'état de l'image
    if (pictureValue === null || pictureValue === "") {
      // Cas 2 : Image supprimée (utilisateur a cliqué sur le bouton delete)
      // Envoyer une chaîne vide pour signaler la suppression
      formData.append("picture", "");
    } else if (
      typeof pictureValue === "object" &&
      pictureValue !== null &&
      "src" in pictureValue &&
      pictureValue.src
    ) {
      // Cas 3 : Image existante non modifiée
      // Envoyer le chemin existant
      formData.append("picture", pictureValue.src);
    } else if (typeof pictureValue === "string") {
      // Cas 3 : Chemin d'image existant (format string)
      formData.append("picture", pictureValue);
    }
    // Si pictureValue est undefined, ne pas ajouter le champ picture
    // Le backend conservera l'image existante
  }

  Object.entries(params.data).forEach(([key, value]) => {
    if (key !== "picture" && value !== undefined && value !== null) {
      formData.append(key, String(value));
    }
  });

  if ("id" in params && params.id) {
    formData.append("slug", String(params.id));
  }

  return formData;
};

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

    const { json } = await httpClient(
      `${apiUrl}/${resource}?${query.toString()}`,
    );

    if (resource === "products") {
      const JsonResult = json as GetProductsResponse;

      return {
        data: JsonResult.products.map((item: ProductItem) => ({
          ...item,
          id: item.slug,
        })),
        total: json.total,
      };
    }

    if (resource === "users") {
      const jsonResult = json as GetUsersResponse;
      return {
        data: jsonResult.users,
        total: jsonResult.total,
      };
    }

    return baseProvider.getList(resource, params);
  },
  getOne: async (
    resource: string,
    params: GetOneParams,
  ): Promise<GetOneResult> => {
    if (resource === "products") {
      const slug: string = params.id;

      const { json } = await httpClient(`${apiUrl}/${resource}/${slug}`);
      return {
        data: {
          ...json,
          id: slug,
        },
      };
    }

    if (resource === "users") {
      const { json } = await httpClient(`${apiUrl}/${resource}/${params.id}`);

      return {
        data: json,
      };
    }

    return baseProvider.getOne(resource, params);
  },
  create: async (
    resource: string,
    params: CreateParams<ProductParams>,
  ): Promise<CreateResult<ProductParams & { id: string }>> => {
    if (resource === "products") {
      const formData = createProductFormData(params);

      const response = await fetch(`${apiUrl}/${resource}`, {
        method: "POST",
        body: formData as unknown as BodyInit,
        headers: undefined,
      });

      const json = await response.json();
      return { data: json };
    }

    return baseProvider.create(resource, params);
  },
  update: async (
    resource: string,
    params: UpdateParams<ProductParams & { id: string }>,
  ): Promise<UpdateResult<ProductParams & { id: string }>> => {
    if (resource === "products") {
      const formData = createProductFormData(params);
      formData.append("id", String(params.id));

      const response = await fetch(`${apiUrl}/${resource}/${params.id}`, {
        method: "PUT",
        body: formData as unknown as BodyInit,
        headers: undefined,
      });

      const json = await response.json();

      return { data: json };
    }

    return baseProvider.update(resource, params);
  },
};

export default DataProvider;
