import {
  DateField,
  EmailField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const UserShow = () => (
  <Show>
    <SimpleShowLayout>
      <EmailField source="email" />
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
    </SimpleShowLayout>
  </Show>
);
