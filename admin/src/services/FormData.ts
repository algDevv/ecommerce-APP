import { CreateParams, UpdateParams } from "react-admin";
import { ProductParams } from "../@types/dataprovider";

export const createProductFormData = (
  params:
    | CreateParams<ProductParams>
    | UpdateParams<ProductParams & { id: string }>,
): FormData => {
  const formData = new FormData();

  // Gestion de l'image
  const pictureValue = params.data.picture;

  if (
    typeof pictureValue === "object" &&
    pictureValue !== null &&
    "rawFile" in pictureValue &&
    pictureValue.rawFile instanceof File
  ) {
    // Cas 1 : Nouvelle image uploadée
    formData.append("picture", pictureValue.rawFile);
  } else if ("id" in params && params.id) {
    // Mode édition : envoyer explicitement l'état de l'image
    if (pictureValue === null || pictureValue === "") {
      // Cas 2 : Image supprimée (utilisateur a cliqué sur le bouton delete)
      // Envoyer une chaîne vide pour signaler la suppression
      formData.append("picture", "");
    } else if (
      typeof pictureValue === "object" &&
      pictureValue !== null &&
      "src" in pictureValue &&
      pictureValue.src
    ) {
      // Cas 3 : Image existante non modifiée
      // Envoyer le chemin existant
      formData.append("picture", pictureValue.src);
    } else if (typeof pictureValue === "string") {
      // Cas 3 : Chemin d'image existant (format string)
      formData.append("picture", pictureValue);
    }
    // Si pictureValue est undefined, ne pas ajouter le champ picture
    // Le backend conservera l'image existante
  }

  Object.entries(params.data).forEach(([key, value]) => {
    if (key !== "picture" && value !== undefined && value !== null) {
      formData.append(key, String(value));
    }
  });

  if ("id" in params && params.id) {
    formData.append("slug", String(params.id));
  }

  return formData;
};
