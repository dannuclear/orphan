import Typography from "@mui/material/Typography"

export const UserInfo = ({
    fullName = "ИМЯ НЕ УКАЗАНО",
    orgName = "ОРГАНИЗАЦИЯ НЕ УКАЗАНА"
}: { fullName?: string, orgName?: string }) => {
    return (
        <>
            <Typography>{fullName}</Typography>
            <Typography variant="caption">{orgName}</Typography>
        </>
    )
}