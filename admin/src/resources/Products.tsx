import {
  List,
  Datagrid,
  TextField,
  DateField,
  NumberField,
  ShowButton,
} from "react-admin";

export const ProductsList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="scientific_name" />
      <TextField source="description" />
      <NumberField
        source="price"
        locales="fr-FR"
        options={{ style: "currency", currency: "EUR" }}
      />
      <TextField source="picture" />
      <TextField source="species" />
      <TextField source="slug" />
      <TextField source="planting_country" />
      <NumberField source="stock" />
      <DateField source="created_at" locales="fr-FR" />
      <DateField source="updated_at" locales="fr-FR" />
      <ShowButton />
    </Datagrid>
  </List>
);
