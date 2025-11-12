import { Stack } from "@mui/material";
import {
  Show,
  SimpleShowLayout,
  TextField,
  NumberField,
  DateField,
  useRecordContext,
  Labeled,
} from "react-admin";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface FullUrlImageFieldProps {
  source: string;
  alt?: string;
  title: string;
  style?: React.CSSProperties;
  className?: string;
  placeholder?: string; // URL du placeholder
}

export const FullUrlImageField: React.FC<FullUrlImageFieldProps> = ({
  source,
  alt,
  title,
  style,
  className,
  placeholder,
}) => {
  const record = useRecordContext();
  const value = record?.[source] as string | undefined;

  const src = value ? `${API_BASE_URL}${value}` : placeholder;

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt || (record?.name as string) || ""}
      title={title || alt || (record?.name as string) || ""}
      style={{
        maxWidth: 200,
        borderRadius: 8,
        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
        ...style,
      }}
      className={className}
    />
  );
};

export const ProductShow = () => (
  <Show>
    <SimpleShowLayout>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems="stretch" // <- important pour étirer les colonnes
      >
        {/* Colonne gauche */}
        <Stack spacing={1} flex={1}>
          <Labeled>
            <TextField source="name" label="Nom" />
          </Labeled>
          <Labeled>
            <TextField source="scientific_name" label="Nom scientifique" />
          </Labeled>
          <Labeled>
            <TextField source="description" />
          </Labeled>
          <Labeled>
            <NumberField
              source="price"
              locales="fr-FR"
              options={{ style: "currency", currency: "EUR" }}
              label="Prix de vente"
            />
          </Labeled>
          <Labeled>
            <TextField source="species" label="Espèce" />
          </Labeled>
          <Labeled>
            <TextField source="planting_country" label="Pays de plantation" />
          </Labeled>
          <Labeled>
            <NumberField source="stock" />
          </Labeled>
          <Labeled>
            <DateField source="created_at" locales="fr-FR" label="Crée le" />
          </Labeled>
          <Labeled>
            <DateField
              source="updated_at"
              locales="fr-FR"
              label="Mise à jour"
            />
          </Labeled>
        </Stack>

        {/* Colonne droite */}
        <FullUrlImageField
          source="picture"
          title="name"
          style={{
            maxWidth: 200,
            width: "100%",
            objectFit: "contain", // pour que l'image remplisse verticalement sans déformation
          }}
        />
      </Stack>
    </SimpleShowLayout>
  </Show>
);
