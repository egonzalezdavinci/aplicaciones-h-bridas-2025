import {Router} from 'express';
import controllerAccount from '../controllers/api-controller-account.js';
import {validateCreateAccountJudge, validateCreateAccountJudgeCreateJudge, verifySession} from '../../middleware/vote-check.js';
const route = Router();

route.post('/account', [validateCreateAccountJudgeCreateJudge], controllerAccount.createAccountJudge);
route.post('/session', [validateCreateAccountJudge], controllerAccount.login);
route.delete('/session',[verifySession],controllerAccount.logout);
route.post('/reset-request', controllerAccount.requestPasswordReset);
route.post('/reset-password/:token', controllerAccount.applyPasswordReset);

export default route;