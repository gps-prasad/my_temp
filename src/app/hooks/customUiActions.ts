import { cs, UiButton, UiLink } from '../lib/uiActions';
import { useToastContext } from '../lib/contextProviders/toastContext';
import { useAppDispatch, useAppSelector } from './reduxHooks';

/**
 * React hook to access the singleton UIActions instance.
 * This ensures the same instance is used throughout the app.
 */
export function useCustomUiActions() {
  const toastContext = useToastContext();
  const dispatch = useAppDispatch();
  const uiActionsStore = useAppSelector((store)=>store.uiActions)
  cs.init(toastContext,dispatch);

  const createUIAction = (type: string, props: any) => {
    if (type === 'button') {
      return UiButton.render(props);
    }
    if (type === 'link') {
      return UiLink.render(props);
    }
    throw new Error(`Unknown UI object type: ${type}`);
  };

  return { createUIAction };
}
