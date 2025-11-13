import { Admin, LoginWithEmail, Resource } from "react-admin";
import { Layout } from "./Layout";

import dataProvider from "./providers/DataProvider";
import authProvider from "./providers/Authprovider";

import { ProductsList } from "./resources/Products/Products";
import { ProductShow } from "./resources/Products/ProductShow";
import { ProductEdit } from "./resources/Products/ProductEdit";
import { ProductCreate } from "./resources/Products/ProductCreate";
import { UsersList } from "./resources/Users/Users";

export const App = () => (
  <Admin
    layout={Layout}
    authProvider={authProvider}
    dataProvider={dataProvider}
    loginPage={LoginWithEmail}
    requireAuth
  >
    <Resource name="users" list={UsersList} />

    <Resource
      name="products"
      create={ProductCreate}
      list={ProductsList}
      show={ProductShow}
      edit={ProductEdit}
    />
  </Admin>
);
