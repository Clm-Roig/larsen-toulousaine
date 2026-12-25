"use client";

import { useForm } from "@mantine/form";
import {
  Button,
  Checkbox,
  Group,
  Stack,
  TextInput,
  FileInput,
  Text,
  ActionIcon,
  CloseButton,
  Divider,
} from "@mantine/core";
import { IconFile, IconLink, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import OptimizedImage from "@/components/OptimizedImage";
import { isImageUrl, isValidUrl } from "@/utils/utils";
import {
  INVALID_IMAGE_URL_ERROR_MSG,
  INVALID_URL_ERROR_MSG,
} from "@/domain/errors";
import { Organization } from "@prisma/client";

interface OrganizationFormValues {
  id?: string;
  contactText: Organization["contactText"];
  facebookUrl: Organization["facebookUrl"];
  instagramUrl: Organization["instagramUrl"];
  isActive: boolean;
  isLocal: boolean;
  link: string | null;
  logoFile: File | null;
  logoUrl: string | null;
  name: string;
}

interface Props {
  initialValues?: Partial<OrganizationFormValues>;
  isLoading: boolean;
  onSubmit: (values: OrganizationFormValues) => void;
}

export default function OrganizationForm({
  initialValues,
  isLoading,
  onSubmit,
}: Props) {
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialValues?.logoUrl ?? null,
  );

  const form = useForm<OrganizationFormValues>({
    initialValues: {
      id: initialValues?.id ?? "",
      // TODO: allow contactText edition
      contactText: initialValues?.contactText ?? "",
      facebookUrl: initialValues?.facebookUrl ?? "",
      instagramUrl: initialValues?.instagramUrl ?? "",
      isActive: initialValues?.isActive ?? true,
      isLocal: initialValues?.isLocal ?? true,
      link: initialValues?.link ?? "",
      logoFile: null,
      logoUrl: initialValues?.logoUrl ?? "",
      name: initialValues?.name ?? "",
    },
    validateInputOnBlur: true,
    validate: {
      name: (value) => (!value.trim() ? "Le nom est requis." : null),
      link: (value) =>
        !value || isValidUrl(value) ? null : INVALID_URL_ERROR_MSG,
      logoUrl: (value) =>
        !value || isImageUrl(value) ? null : INVALID_IMAGE_URL_ERROR_MSG,
    },
  });

  const handleFileChange = (file: File | null) => {
    form.setFieldValue("logoFile", file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      form.setFieldValue("logoUrl", "");
    } else {
      setImagePreview(null);
    }
  };

  // Sync form values when initialValues prop changes
  useEffect(() => {
    if (initialValues && form.values.id !== initialValues.id) {
      form.setValues({
        id: initialValues.id,
        contactText: initialValues.contactText,
        facebookUrl: initialValues.facebookUrl,
        instagramUrl: initialValues.instagramUrl,
        isActive: initialValues.isActive,
        isLocal: initialValues.isLocal,
        link: initialValues.link,
        logoFile: null,
        logoUrl: initialValues.logoUrl ?? "",
        name: initialValues.name,
      });
    }
  }, [form, initialValues]);

  const handleFormSubmit = (values: OrganizationFormValues) => {
    const cleanedValues: OrganizationFormValues = {
      ...values,
      // Trim and nullify "" values
      link: values.link?.trim() ? values.link : null,
      logoUrl: values.logoUrl?.trim() ? values.logoUrl : null,
    };
    onSubmit(cleanedValues);
  };

  return (
    <form onSubmit={form.onSubmit(handleFormSubmit)}>
      <Stack gap="md">
        <TextInput
          label="Nom de l'association"
          required
          {...form.getInputProps("name")}
        />
        <Checkbox
          label={
            form.values.isActive ? "Association active" : "Association inactive"
          }
          checked={form.values.isActive}
          {...form.getInputProps("isActive", { type: "checkbox" })}
        />
        <Checkbox
          label={
            form.values.isLocal
              ? "Association locale"
              : "Association non-locale"
          }
          checked={form.values.isLocal}
          {...form.getInputProps("isLocal", { type: "checkbox" })}
        />
        <TextInput
          label="Lien web"
          placeholder="https://..."
          leftSection={<IconLink size={16} />}
          {...form.getInputProps("link")}
        />
        <TextInput
          label="Facebook"
          placeholder="https://facebook.com/..."
          leftSection={<IconLink size={16} />}
          {...form.getInputProps("facebookUrl")}
        />
        <TextInput
          label="Instagram"
          placeholder="https://instagram.com/..."
          leftSection={<IconLink size={16} />}
          {...form.getInputProps("instagramUrl")}
        />
        <Divider />
        <Text>
          Le logo doit <b>impérativement</b> être un fichier png noir sur fond
          transparent.
        </Text>
        <Stack gap={"sm"}>
          <FileInput
            label="Logo (Fichier)"
            placeholder="Choisir une image"
            accept="image/*"
            leftSection={<IconFile size={16} />}
            rightSection={
              !!form.values.logoFile && (
                <CloseButton
                  onClick={() => {
                    form.setFieldValue("logoFile", null);
                    setImagePreview(null);
                  }}
                />
              )
            }
            value={form.values.logoFile}
            onChange={handleFileChange}
            disabled={Boolean(form.values.logoUrl)}
          />

          <Text ta="center" size="sm" c="dimmed">
            OU
          </Text>

          <TextInput
            label="Logo (URL externe)"
            placeholder="https://..."
            {...form.getInputProps("logoUrl")}
            disabled={Boolean(form.values.logoFile)}
            onChange={(event) => {
              form.getInputProps("logoUrl").onChange(event);
              setImagePreview(event.currentTarget.value);
            }}
            rightSection={
              <ActionIcon
                // Mimic Select clearable icon
                variant="transparent"
                color="gray"
                aria-label="Clear input"
                size="xs"
                disabled={!form.values.logoUrl}
                onClick={() => {
                  form.setFieldValue("logoUrl", "");
                  setImagePreview(null);
                }}
              >
                <IconX />
              </ActionIcon>
            }
          />
        </Stack>
        {imagePreview && (
          <OptimizedImage
            src={imagePreview || form.values.logoUrl}
            alt="Aperçu du logo"
            m="auto"
          />
        )}
      </Stack>

      <Group justify="flex-end" mt="xl">
        <Button loading={isLoading} type="submit">
          Enregistrer
        </Button>
      </Group>
    </form>
  );
}
