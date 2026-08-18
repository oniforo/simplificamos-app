'use client'

import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';

import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';

import AppBar from '@/components/AppBar';
import Drawer from '@/components/Drawer';
import Stepper from '@/components/Stepper';

const DrawerHeader = styled('div')(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'flex-end',
	padding: theme.spacing(0, 1),
	// necessary for content to be below app bar
	...theme.mixins.toolbar,
}));

export default function MiniDrawer() {

	const [open, setOpen] = React.useState(false);

	return (
		<Box sx={{ display: 'flex' }}>
			<CssBaseline />
			<AppBar open={open} setOpen={setOpen} />
			<Drawer open={open} setOpen={setOpen} />
			<Box component="main" sx={{ flexGrow: 1, p: 3 }} className='bg-slate-100 min-h-screen'>
				<DrawerHeader />
				<Typography variant='h3' className='font-bold'>
					Calculadora do Simples Nacional
				</Typography>
				<Stepper />
			</Box>
		</Box>
	);
}