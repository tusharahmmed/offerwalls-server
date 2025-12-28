import express from 'express';

const router = express.Router();

const moduleRoutes: { path: string; route: express.Router }[] = [
  // {
  //   path: '/auth',
  //   route: AuthRoutes,
  // },
  // {
  //   path: '/profile',
  //   route: ProfileRoutes,
  // },
  // {
  //   path: '/users',
  //   route: UserRoutes,
  // },
];

moduleRoutes.forEach(module => router.use(module.path, module.route));
export const applicationRoutes = router;
