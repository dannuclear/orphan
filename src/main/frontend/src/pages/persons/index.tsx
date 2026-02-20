import { PersonDialog } from "@features/person"
import useCreatePerson from "@features/person/model/use-create-person"
import usePerson from "@features/person/model/use-person"
import useUpdatePerson from "@features/person/model/use-update-person"
import { FormControlLabel, Switch } from "@mui/material"
import Grid from "@mui/material/Grid"
import { rqClient } from "@shared/api/instance"
import { queryClient } from "@shared/api/query-client"
import type { Category, CreatePersonRequest, Person, SocialInstitution } from "@shared/api/schema"
import { useDialogControl } from "@shared/model/use-dialog-control"
import { CategorySelect } from "@widgets/category/ui/CategorySelect"
import { PersonTable } from "@widgets/person/ui/PersonTable"
import { SocialInstitutionSelect } from "@widgets/socialInstitution/ui/SocialInstitutionSelect"
import { useMemo, useState } from "react"

const PersonListPage = () => {
    const personDialog = useDialogControl()
    const { data } = usePerson(personDialog.id)
    const { mutate: create, isPending: isPendingCreate } = useCreatePerson();
    const { mutate: update, isPending: isPendingUpdate } = useUpdatePerson();

    const [category, setCategory] = useState<Category>({})
    const [socialInstitution, setSocialInstitution] = useState<SocialInstitution>({})
    const [courtDecision, setCourtDecision] = useState<boolean>(false)
    const [archive, setArchive] = useState<boolean>(false)
    const [svo, setSvo] = useState<boolean>(false)
    const [disabledChild, setDisabledChild] = useState<boolean>(false)

    const onSuccessMutate = () => {
        personDialog.close()
        queryClient.invalidateQueries(rqClient.queryOptions("get", "/api/v1/persons"))
    }

    const onSuccess = (data: Person) => {
        if (typeof personDialog.id === "number") {
            update({
                params: {
                    path: { id: personDialog.id }
                },
                body: data
            }, { onSuccess: onSuccessMutate })
        } else {
            create({
                body: data as CreatePersonRequest
            }, { onSuccess: onSuccessMutate })
        }
    }

    const filterQuery = useMemo(() => ({
        categoryIds: category?.id ? [category.id] : [],
        socialInstitutionIds: socialInstitution?.id ? [socialInstitution.id] : [],
        courtDecision: courtDecision,
        archive: archive,
        svo: svo,
        disabledChild: disabledChild
    }), [category, socialInstitution, courtDecision, archive, svo, disabledChild])

    return (
        <Grid container spacing={1} sx={{ pt: 1 }}>
            <Grid size={2}>
                <CategorySelect
                    label="Льготная категория"
                    multiple={false}
                    onChange={(_, x) => setCategory(x ?? {})}
                    value={category} />
            </Grid>
            <Grid size={10}>
                <SocialInstitutionSelect
                    label="Социальное учереждение"
                    multiple={false}
                    onChange={(_, x) => setSocialInstitution(x ?? {})}
                    value={socialInstitution} />
            </Grid>
            <Grid size={2}>
                <FormControlLabel
                    control={<Switch
                        onChange={(e) => setCourtDecision(e.target.checked)}
                        checked={courtDecision} />}
                    label="По судебному решению" />
            </Grid>
            <Grid size={2}>
                <FormControlLabel
                    control={<Switch
                        onChange={(e) => setArchive(e.target.checked)}
                        checked={archive} />}
                    label="Показать архивные" />
            </Grid>
            <Grid size={2}>
                <FormControlLabel
                    control={<Switch
                        onChange={(e) => setSvo(e.target.checked)}
                        checked={svo} />}
                    label="СВО" />
            </Grid>
            <Grid size={2}>
                <FormControlLabel
                    control={<Switch
                        onChange={(e) => setDisabledChild(e.target.checked)}
                        checked={disabledChild} />}
                    label="Ребенок-инвалид" />
            </Grid>
            <Grid size={12}>
                <PersonTable
                    onAdd={personDialog.prepare}
                    onEdit={personDialog.edit}
                    filters={filterQuery}
                />
                <PersonDialog
                    onCancel={personDialog.close}
                    open={personDialog.open}
                    isPending={isPendingCreate || isPendingUpdate}
                    person={data}
                    formProps={{
                        onSuccess: onSuccess
                    }}
                />
            </Grid>
        </Grid>)
}

export { PersonListPage as Component }

