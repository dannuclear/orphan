import logo from '@assets/logo.svg';
import { Box, Button, Card, FormControl, FormLabel, Stack, styled, TextField, Typography } from '@mui/material';
import type { Credentials } from '@shared/auth';

const SignInCard = styled(Card)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    alignItems: 'center',
    width: '100%',
    padding: theme.spacing(4),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: '450px',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));

const SignInContainer = styled(Stack)(({ theme }) => ({
    // height: '100%',
    minHeight: '100%',
    padding: theme.spacing(2),
    [theme.breakpoints.up('sm')]: {
        padding: theme.spacing(4),
    },
    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

export type LoginFormProps = {
    onSubmit?: (credentials: Credentials) => void,
    isError: boolean,
    errorMessage?: string | null
}

export const LoginForm = ({ onSubmit, isError, errorMessage }: LoginFormProps) => {

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget);
        const username = data.get('username')
        const password = data.get('password')

        if (!username || !password) {
            return;
        }

        if (onSubmit) onSubmit(({
            username: String(username),
            password: String(password)
        }))
    }
    
    return (
        <SignInContainer direction="column" justifyContent="space-between">
            <SignInCard variant="outlined">
                <img src={logo} width={130} ></img>
                <Typography variant="h5" textAlign="center">Жилищный сертификат</Typography>
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    noValidate
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        gap: 1,
                    }}
                >
                    {isError && <Typography sx={{ textAlign: 'center', color: 'red' }}>{errorMessage}</Typography>}
                    <FormControl>
                        <FormLabel htmlFor="username">Имя пользователя</FormLabel>
                        <TextField
                            // error={emailError}
                            // helperText="Имя пользователя должно быть указано"
                            id="username"
                            type="login"
                            name="username"
                            placeholder="Имя пользователя"
                            autoFocus
                            required
                            fullWidth
                            variant="outlined"
                        // color={emailError ? 'error' : 'primary'}
                        />
                    </FormControl>
                    <FormControl>
                        <FormLabel htmlFor="password">Пароль</FormLabel>
                        <TextField
                            // error={passwordError}
                            // helperText="Пароль должен быть указан"
                            name="password"
                            placeholder="••••••"
                            type="password"
                            id="password"
                            autoFocus
                            required
                            fullWidth
                            variant="outlined"
                        // color={passwordError ? 'error' : 'primary'}
                        />
                    </FormControl>
                    {/* <FormControlLabel
                        control={<Checkbox value="remember" color="primary" />}
                        label="Запомнить меня"
                    /> */}
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                    // onClick={validateInputs}
                    >
                        Войти
                    </Button>
                </Box>
            </SignInCard>
        </SignInContainer>
    )
}
