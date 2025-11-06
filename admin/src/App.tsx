import { Admin, Resource } from "react-admin";
import { Layout } from "./Layout";
import DataProvider from "./providers/DataProvider";
import { ProductsList } from "./resources/Products";
import { ProductShow } from "./resources/ProductShow";
import { ProductEdit } from "./resources/ProductEdit";

export const App = () => (
  <Admin layout={Layout} dataProvider={DataProvider}>
    <Resource
      name="products"
      list={ProductsList}
      show={ProductShow}
      edit={ProductEdit}
    />
  </Admin>
);
