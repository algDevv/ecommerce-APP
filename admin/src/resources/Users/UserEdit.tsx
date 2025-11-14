import { Box } from "@mui/material";
import {
  Edit,
  Form,
  PasswordInput,
  SaveButton,
  SelectInput,
  TextInput,
} from "react-admin";

export const UserEdit = () => (
  <Edit>
    <Box sx={{ p: 4 }}>
      <Form>
        <TextInput source="email" />
        <PasswordInput source="password" />
        <SelectInput
          source="role"
          choices={[
            { id: "admin", name: "Administrateur" },
            { id: "user", name: "Client" },
          ]}
        />
        <TextInput source="firstname" />
        <TextInput source="lastname" />
        <TextInput source="phone" />
        <TextInput source="address" />
        <TextInput source="city" />
        <TextInput source="postcode" />
        <TextInput source="country" />
        <SaveButton />
      </Form>
    </Box>
  </Edit>
);
