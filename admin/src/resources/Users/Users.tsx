import { Datagrid, DateField, List, TextField } from "react-admin";

export const UsersList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <TextField source="email" />
      <TextField source="role" />
      <TextField source="firstname" />
      <TextField source="lastname" />
      <TextField source="phone" />
      <TextField source="address" />
      <TextField source="city" />
      <TextField source="postcode" />
      <TextField source="country" />
      <DateField source="last_connection" locales="fr-FR" />
      <DateField source="created_at" locales="fr-FR" />
      <DateField source="updated_at" locales="fr-FR" />
    </Datagrid>
  </List>
);
