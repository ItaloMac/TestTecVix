import { IconButton, Modal, Stack, Switch } from "@mui/material";
import { useZTheme } from "../../stores/useZTheme";
import { CloseXIcon } from "../../icons/CloseXIcon";
import { TextRob12Font2Xs } from "../Text2Xs";
import { ActionButton } from "../Buttons/ActionButton";
import { InputLabel } from "../Inputs/Input";
import { TextRob14FontXsB } from "../TextXsB";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useZUserProfile } from "../../stores/useZUserProfile";

interface IModalEditVMProps {
  open: boolean;
  initialValues: {
    name: string;
    cpu: number;
    memory: number;
    disk: number;
    backupEnabled: boolean;
  };
  onClose: () => void;
  onConfirm: (payload: {
    vmName: string;
    password?: string;
    vCPU: number;
    ram: number;
    disk: number;
    backupEnabled: boolean;
  }) => void;
  onDelete?: () => void;
}

export const ModalEditVM = ({
  open,
  initialValues,
  onClose,
  onConfirm,
  onDelete,
}: IModalEditVMProps) => {
  const { mode, theme } = useZTheme();
  const { t } = useTranslation();
  const { role } = useZUserProfile();

  const [vmName, setVmName] = useState(initialValues.name);
  const [password, setPassword] = useState("");
  const [vCPU, setVCPU] = useState(initialValues.cpu);
  const [ram, setRam] = useState(initialValues.memory);
  const [disk, setDisk] = useState(initialValues.disk);
  const [backupEnabled, setBackupEnabled] = useState(
    initialValues.backupEnabled,
  );

  const handleSave = async () => {
    await onConfirm({
      vmName,
      ...(password && { password }),
      vCPU,
      ram,
      disk,
      backupEnabled,
    });
    onClose();
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
  };

  const isAdmin = role === "admin";

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <Stack
        sx={{
          width: "520px",
          backgroundColor: theme[mode].mainBackground,
          borderRadius: "16px",
          padding: "16px",
          gap: "12px",
        }}
      >
        {/* Header */}
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <TextRob12Font2Xs sx={{ color: theme[mode].primary }}>
            {t("home.editVm")}
          </TextRob12Font2Xs>

          <IconButton onClick={onClose}>
            <CloseXIcon fill={theme[mode].gray} />
          </IconButton>
        </Stack>

        {/* Nome */}
        <InputLabel
          value={vmName}
          onChange={(e) => setVmName(e)}
          placeholder={t("home.vmName")}
        />

        {/* Senha */}
        <InputLabel
          type="password"
          value={password}
          onChange={(e) => setPassword(e)}
          placeholder={t("home.vmPassword")}
        />

        {/* CPU */}
        <InputLabel
          type="number"
          value={vCPU}
          onChange={(e) => setVCPU(Number(e))}
          placeholder={t("home.cpu")}
        />

        {/* RAM */}
        <InputLabel
          type="number"
          value={ram}
          onChange={(e) => setRam(Number(e))}
          placeholder={t("home.ram")}
        />

        {/* Disco */}
        <InputLabel
          type="number"
          value={disk}
          onChange={(e) => setDisk(Number(e))}
          placeholder={t("home.disk")}
        />

        {/* Backup */}
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 4px",
          }}
        >
          <TextRob14FontXsB sx={{ fontSize: "12px", color: theme[mode].gray }}>
            {t("home.backup")}
          </TextRob14FontXsB>

          <Switch
            checked={backupEnabled}
            onChange={(e) => setBackupEnabled(e.target.checked)}
          />
        </Stack>

        {/* Actions */}
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: "8px",
            gap: "8px",
          }}
        >
          {/* Delete Button - Only for Admin */}
          {isAdmin && onDelete && (
            <ActionButton
              onClick={handleDelete}
              sx={{
                backgroundColor: theme[mode].red,
                width: "100px",
                height: "32px",
                borderRadius: "12px",
                "&:hover": {
                  backgroundColor: theme[mode].red,
                  opacity: 0.8,
                },
              }}
              text={
                <TextRob14FontXsB
                  sx={{
                    fontSize: "12px",
                    color: "#FFFFFF",
                    fontWeight: "500",
                  }}
                >
                  {t("home.deleteVm")}
                </TextRob14FontXsB>
              }
            />
          )}

          <Stack
            sx={{
              flexDirection: "row",
              gap: "8px",
              marginLeft: "auto",
            }}
          >
            <ActionButton
              onClick={onClose}
              sx={{
                backgroundColor: theme[mode].grayLight,
                width: "120px",
                height: "32px",
                borderRadius: "12px",
              }}
              text={
                <TextRob14FontXsB
                  sx={{ fontSize: "12px", color: theme[mode].gray }}
                >
                  {t("generic.cancel")}
                </TextRob14FontXsB>
              }
            />

            <ActionButton
              onClick={handleSave}
              backgroundColor={theme[mode].blueMedium}
              sx={{
                width: "160px",
                height: "32px",
                borderRadius: "12px",
              }}
              text={
                <TextRob14FontXsB
                  sx={{
                    fontSize: "12px",
                    color: theme[mode].btnDarkText,
                    fontWeight: "500",
                  }}
                >
                  {t("generic.save")}
                </TextRob14FontXsB>
              }
            />
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};
