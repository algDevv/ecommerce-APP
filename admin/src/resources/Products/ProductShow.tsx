import {
  Show,
  SimpleShowLayout,
  TextField,
  NumberField,
  DateField,
} from "react-admin";

export const ProductShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="name" />
      <TextField source="scientific_name" />
      <TextField source="description" />
      <NumberField
        source="price"
        locales="fr-FR"
        options={{ style: "currency", currency: "EUR" }}
      />
      <TextField source="species" />
      <TextField source="planting_country" />
      <NumberField source="stock" />
      <DateField source="created_at" locales="fr-FR" />
      <DateField source="updated_at" locales="fr-FR" />
    </SimpleShowLayout>
  </Show>
);
