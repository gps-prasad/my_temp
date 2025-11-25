import { Button } from "@mui/material";
import { ToastContextType } from "./contextProviders/toastContext";
import { AppDispatch } from "../store/store";
import { openModal } from "../store/reducers/uiActions";

export class cs {
  private static dispatch:AppDispatch;
  private static toastContext:ToastContextType;
  private constructor() {}
  private static data : any = {
    teachersTable:{
      title:'Teachers',
      content:'/iframe/multiSelect',
    },
    typeHead:{
      title:'Type Head',
      content:'/iframe/typeHead',
    }
  };
  
  static init(toastContext:ToastContextType,dispatch:AppDispatch) {
    this.dispatch = dispatch;
    this.toastContext = toastContext;
  }
  static open(id: string) {
    this.dispatch(openModal({ title: this.data[id].title, content: this.data[id].content, isConfirmationModal: false }));
  }
  private static getToastContext(): ToastContextType {
    if (!this.toastContext) {
      throw new Error("Toast context not initialized");
    }
    return this.toastContext;
  }
  static showError(msg: string) {
    return this.getToastContext().showError(msg);
  }

  static showSuccess(msg: string) {
    return this.getToastContext().showSuccess(msg);
  }

  static showWarning(msg: string) {
    return this.getToastContext().showWarning(msg);
  }

  static showInfo(msg: string) {
    return this.getToastContext().showInfo(msg);
  }
}

// Button UI Object
export class UiButton {
  static render(props:any) {
    const onClick = () => {
      eval(props.script)
    }
    return (
      <Button size="small" variant={props.buttonStyle} color={props.buttonColor} onClick={() => onClick()}>
        {props.name}
      </Button>
    );
  }
}

// Link UI Object
export class UiLink {

  static render(props:any) {
    const onClick = () => {
      eval(props.script)
    }
    return (
      <a href={props.href} onClick={() => onClick()}>
        {props.name}
      </a>
    );
  }
}

