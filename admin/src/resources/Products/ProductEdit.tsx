import { Box } from "@mui/material";
import { useState } from "react";
import {
  Edit,
  Form,
  ImageField,
  ImageInput,
  NumberInput,
  required,
  SaveButton,
  TextInput,
  useRecordContext,
} from "react-admin";

const ProductEditForm = () => {
  const record = useRecordContext();
  const [isRemove, setIsRemove] = useState();
  if (!record) return null;

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  return (
    <Form warnWhenUnsavedChanges defaultValues={record}>
      <TextInput disabled label="Id" source="id" />
      <TextInput source="name" validate={[required()]} />
      <TextInput source="scientific_name" validate={[required()]} />
      <TextInput source="description" multiline minRows={10} />
      <NumberInput source="price" step={0.01} validate={[required()]} />

      <ImageInput
        source="picture"
        accept={{ "image/*": [".png", ".jpg", ".jpeg"] }}
        format={(value) =>
          // Cette fonction dit à React Admin comment formater la valeur reçue depuis le backend
          value && typeof value === "string"
            ? [{ src: `${apiBaseUrl}${value}`, title: "Current image" }]
            : value
        }
      >
        <ImageField source="src" title="title" />
      </ImageInput>

      <TextInput source="species" />
      <TextInput source="slug" />
      <TextInput source="planting_country" />
      <NumberInput source="stock" min={0} validate={[required()]} />
      <SaveButton />
    </Form>
  );
};

export const ProductEdit = () => (
  <Edit>
    <Box sx={{ p: 4 }}>
      <ProductEditForm />
    </Box>
  </Edit>
);
