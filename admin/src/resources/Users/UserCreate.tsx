import { Box } from "@mui/material";
import {
  Create,
  Form,
  PasswordInput,
  required,
  SaveButton,
  SelectInput,
  TextInput,
} from "react-admin";

interface UserFormValues {
  email?: string;
  role?: "admin" | "user";
  password?: string;
  confirm?: string;
  firstname?: string;
  lastname?: string;
  phone?: string;
  address?: string;
  city?: string;
  postcode?: string;
  country?: string;
}

const equalToPassword = (value: string, allValues: UserFormValues) => {
  if (value !== allValues.password) {
    return "Les mots de passe ne sont pas identique";
  }
};

export const UserCreate = (
  <Create redirect="list">
    <Box sx={{ p: 4 }}>
      <Form>
        <TextInput source="email" type="email" validate={[required()]} />
        <SelectInput
          source="role"
          choices={[
            { id: "admin", name: "Administrateur" },
            { id: "user", name: "Utilisateur" },
          ]}
        />
        <PasswordInput source="password" validate={[required()]} />
        <PasswordInput source="confirm" validate={equalToPassword} />
        <TextInput source="firstname" validate={[required()]} />
        <TextInput source="lastname" validate={[required()]} />
        <TextInput source="phone" />
        <TextInput source="address" />
        <TextInput source="city" />
        <TextInput source="postcode" />
        <TextInput source="country" />
        <SaveButton />
      </Form>
    </Box>
  </Create>
);
