import { Admin, LoginWithEmail, Resource } from "react-admin";
import { Layout } from "./Layout";
import dataProvider from "./providers/DataProvider";
import { ProductsList } from "./resources/Products";
import { ProductShow } from "./resources/ProductShow";
import { ProductEdit } from "./resources/ProductEdit";
import authProvider from "./providers/Authprovider";
import MyLogin from "./components/Login";

export const App = () => (
  <Admin
    layout={Layout}
    authProvider={authProvider}
    dataProvider={dataProvider}
    loginPage={LoginWithEmail}
    requireAuth
  >
    <Resource
      name="products"
      list={ProductsList}
      show={ProductShow}
      edit={ProductEdit}
    />
  </Admin>
);
