import { Box } from "@mui/material";
import {
  Create,
  Form,
  NumberInput,
  required,
  SaveButton,
  TextInput,
} from "react-admin";

export const ProductCreate = () => (
  <Create redirect="list">
    <Box sx={{ p: 4 }}>
      <Form warnWhenUnsavedChanges>
        <TextInput source="name" validate={[required()]} />
        <TextInput source="scientific_name" validate={[required()]} />
        <TextInput source="description" multiline minRows={10} />
        <NumberInput source="price" step={0.01} validate={[required()]} />
        // TODO Remplacer par un upload d'image
        <TextInput source="picture" validate={[required()]} />
        <TextInput source="species" />
        <TextInput source="planting_country" />
        <NumberInput source="stock" min={0} validate={[required()]} />
        <SaveButton />
      </Form>
    </Box>
  </Create>
);
