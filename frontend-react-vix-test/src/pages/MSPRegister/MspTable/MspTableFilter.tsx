import { Box, Stack } from "@mui/material";
import { FilterInput } from "../../../components/Inputs/FilterInput";
import { FilterIcon } from "../../../icons/FilterIcon";
import { useZTheme } from "../../../stores/useZTheme";
import { useTranslation } from "react-i18next";
import { useZMspRegisterPage } from "../../../stores/useZMspRegisterPage";
import { CheckboxLabel } from "../../../components/CheckboxLabel";
import { ActionButton } from "../../../components/Buttons/ActionButton";
import AddIcon from "@mui/icons-material/Add";

export const MspTableFilters = () => {
  const { t } = useTranslation();
  const { theme, mode } = useZTheme();

  const {
    mspTableFilter,
    setMspTableFilter,
    isPocFilter,
    setIsPocFilter,
    resetAll,
    setIsEditing,
    setActiveStep,
    setEnterOnEditing,
  } = useZMspRegisterPage();

  const handleCreateNewMsp = () => {
    resetAll();            // limpa dados
    setIsEditing([]);      // garante que não está editando ninguém
    setEnterOnEditing(true); // ENTRA no formulário
    setActiveStep(0);      // primeiro passo
  };
  

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "24px",
        width: "100%",
      }}
    >
      {/* Filtros */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <FilterInput
          icon={<FilterIcon fill={theme[mode].gray} />}
          value={mspTableFilter}
          onChange={setMspTableFilter}
          placeholder={t("mspRegister.filterPlaceholder")}
        />

        <Stack sx={{ justifyContent: "center" }}>
          <CheckboxLabel
            label={t("mspRegister.showOnlyPoc")}
            checked={isPocFilter}
            handleChange={() => setIsPocFilter(!isPocFilter)}
          />
        </Stack>
      </Box>

      {/* Botão Nova MSP */}
      <ActionButton
        icon={<AddIcon />}
        text={t("mspRegister.newMsp")}
        backgroundColor={theme[mode].blue}
        mode={mode}
        onClick={handleCreateNewMsp}
      />
    </Box>
  );
};
