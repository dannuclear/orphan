import { Tab, Tabs } from '@mui/material'
import { grey } from '@mui/material/colors'
import type { Person } from '@shared/api/schema'
import { DefaultDialog, TabPanel, type DefaultDialogProps } from '@shared/ui'
import { useState } from 'react'
// import { usePersonBenefits } from '../api/usePersonBenefits'
// import { usePersonInjuries } from '../api/usePersonInjuries'
// import { usePersonPapers } from '../api/usePersonPapers'
// import { usePersonPaymentInfos } from '../api/usePersonPaymentInfos'
// import { usePersonRelationships } from '../api/usePersonRelationships'
// import { useSavePerson } from '../api/useSavePerson'
// import { useSelectPerson } from '../api/useSelectPerson'

import { PersonForm, type PersonFormProps } from './PersonForm'

export interface PersonDialogProps extends Omit<DefaultDialogProps, 'title' | 'dialogContent'> {
    person?: Person,
    onSuccess?: () => Promise<void>,
    initialTab?: number,
    formProps: Omit<PersonFormProps, "values" | "formId">
}

export const PersonDialog = ({
    person,
    formProps,
    initialTab = 0,
    ...props }: PersonDialogProps) => {
    const [tab, setTab] = useState(initialTab)
    // const { data } = useSelectPerson({ id: personId })
    // const { save, isPending } = useSavePerson()

    // const injuriesQuery = usePersonInjuries(personId as number, data?.id != null)
    // const benefitsQuery = usePersonBenefits(personId as number, data?.id != null)
    // const papersQuery = usePersonPapers(personId as number, data?.id != null)
    // const relationshipsQuery = usePersonRelationships(personId as number, data?.id != null)
    // const paymentInfosQuery = usePersonPaymentInfos(personId as number, data?.id != null)

    // const onFormSuccess = (data: FormData) => {
        // data.papers = papersQuery.data
        // data.relationships = relationshipsQuery.data
        // data.injuries = injuriesQuery.data
        // data.benefits = benefitsQuery.data
        // data.paymentInfos = paymentInfosQuery.data
        // save(data).then(() => onSuccess && onSuccess()).then(() => setTab(0))
    // }

    return (
        <DefaultDialog
            {...props}
            formId='person-form'
            maxWidth="lg"
            fullWidth
            title='Данные человека'
            // isPending={isPending || !personId}
            onSave={() => { }}
            minHeight={700}
            background={grey[700]}
            dialogContent={
                <>
                    <Tabs value={tab} onChange={(_, val) => setTab(val)}>
                        <Tab label="Основные данные" />
                        <Tab label="Решения" />
                    </Tabs>
                    <TabPanel value={tab} index={0} prefix="person" persist>
                        <PersonForm
                            formId='person-form'
                            values={person}
                            {...formProps} />
                    </TabPanel>
                    {/* <TabPanel value={tab} index={1} prefix="person">
                        <PersonPaperTableWithDialog query={papersQuery} />
                    </TabPanel>
                    <TabPanel value={tab} index={2} prefix="person">
                        <PersonRelationshipTableWithDialog query={relationshipsQuery} />
                    </TabPanel>
                    <TabPanel value={tab} index={3} prefix="person">
                        <PersonInjuryTableWithDialog query={injuriesQuery} />
                    </TabPanel>
                    <TabPanel value={tab} index={4} prefix="person">
                        <PersonBenefitTableWithDialog query={benefitsQuery} />
                    </TabPanel>
                    <TabPanel value={tab} index={5} prefix="person">
                        <PersonPaymentInfoTableWithDialog query={paymentInfosQuery} />
                    </TabPanel> */}
                </>
            } />
    )
}
