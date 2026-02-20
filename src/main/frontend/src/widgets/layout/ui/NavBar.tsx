import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import { AppBar, Box, Button, IconButton, Toolbar } from "@mui/material"
import { ROUTES } from "@shared/routes"
import { DefaultIcon } from "@shared/ui"
import { useAuth } from "@widgets/auth"
import { UserInfo } from "entities/user"
import React, { useState } from 'react'
import { useNavigate } from "react-router"
import MainMenu from "./MainMenu"

const items = [
    {
        label: 'Реестр',
        icon: 'fa-users',
        navigate: ROUTES.PERSONS,
        roles: [],
    },
    // {
    //     label: 'Виды заявлений',
    //     icon: 'fa-bars',
    //     navigate: ROUTES.CLAIM_TYPES,
    //     roles: [],
    // },
    // {
    //     label: 'Реестр выплат',
    //     icon: 'fa-credit-card',
    //     navigate: ROUTES.PAYMENTS,
    //     roles: [],
    // },
    // {
    //     label: 'Работа с заявлениями',
    //     icon: 'fa-inbox-full',
    //     roles: [],
    //     items: [
    //         {
    //             label: 'Журнал заявлений',
    //             icon: 'fa-inbox-full',
    //             navigate: ROUTES.STATEMENTS
    //         },
    //         {
    //             label: 'Исполнение мероприятий',
    //             icon: 'fa-box-tissue',
    //             navigate: ROUTES.STATEMENT_MEASURES
    //         },
    //     ]
    // },
    // {
    //     label: 'Журнал мер',
    //     icon: 'fa-hand-heart',
    //     navigate: ROUTES.BENEFITS,
    //     roles: [],
    // },
    // {
    //     label: 'Организации',
    //     icon: 'fa-hotel',
    //     navigate: ROUTES.ORGANIZATIONS,
    //     roles: [],
    // },
    // {
    //     label: 'Справочники',
    //     icon: 'fa-layer-group',
    //     roles: [],
    //     items: [
    //         {
    //             label: 'Документы',
    //             icon: 'fa-id-card',
    //             navigate: ROUTES.PAPERS
    //         },
    //         {
    //             label: 'Степени родства',
    //             icon: 'fa-link-horizontal',
    //             navigate: ROUTES.DEGREES
    //         },
    //     ]
    // },
    {
        label: 'Администрирование',
        icon: 'fa-gears',
        roles: [],
        items: [
            {
                label: 'Пользователи',
                icon: 'fa-users',
                navigate: ROUTES.USERS,
                roles: [],
            },
            {
                label: 'API (Swagger)',
                icon: 'fa-webhook',
                redirect: ROUTES.SWAGGER,
                roles: [],
            },
        ]
    }
]

const NavButton = ({ label, icon, onClick, items }: any) => <Button startIcon={<DefaultIcon iconName={icon} />} onClick={onClick} sx={{ color: 'inherit' }} endIcon={items && <KeyboardArrowDownIcon />}>{label}</Button>

export const NavBar = () => {
    const navigate = useNavigate()
    const { user } = useAuth()

    const [anchorEl, setAnchorEl] = useState<HTMLElement>()
    const [menuItems, setMenuItems] = useState([])

    const onNavClick = (item: any, event: React.MouseEvent<HTMLElement>) => {
        if (item.navigate) {
            navigate(item.navigate);
            setAnchorEl(undefined);
        }
        else {
            setAnchorEl(event.currentTarget);
            setMenuItems(item.items ?? []);
        }
    }

    return (
        <>
            <AppBar position='static'>
                <Toolbar variant='dense'>
                    <IconButton
                        size='large'
                        edge='start'
                        color='inherit' sx={{ mr: 2 }} onClick={() => navigate(ROUTES.STATISTICS)}>
                        <DefaultIcon iconName='fa-duotone fa-people-roof' />
                        {/* <img src={logo} width={25} ></img> */}
                    </IconButton>

                    <Box sx={{ flexGrow: 1 }}>
                        {/* {items.map((item, idx) => ((item.roles.length == 0) || user.authorities.includes(item.roles[0])) && <NavButton key={idx} onClick={(e: React.MouseEvent<HTMLElement>) => onNavClick(item, e)} {...item} />)} */}
                        {items.map((item, idx) => ((item.roles.length == 0)) && <NavButton key={idx} onClick={(e: React.MouseEvent<HTMLElement>) => onNavClick(item, e)} {...item} />)}
                    </Box>

                    <Box sx={{ textAlign: "end" }}>
                        <UserInfo
                            fullName={`${user?.surname ?? ''} ${user?.firstName ?? ''} ${user?.patronymic ?? ''}`}
                            orgName={""} />
                    </Box>
                </Toolbar>
            </AppBar>
            <MainMenu
                anchorEl={anchorEl}
                items={menuItems}
                onClose={() => setAnchorEl(undefined)} />
        </>
    )
}
