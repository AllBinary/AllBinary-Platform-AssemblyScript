/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.globals
// import org.allbinary.business.init.InitInfo
// import org.allbinary.logic.string.StringValidationUtil

@global export class WebAppUrlGlobals extends UrlGlobalsInterface {

    jclassName(): string {
        return "org.allbinary.globals.WebAppUrlGlobals";
    }
    path: string | null = null;
    isWebappPathSet: bool = false;

    jfields_WebAppUrlGlobals(): void {
    this.path = null;
    this.isWebappPathSet = false;
    }

    jinit_WebAppUrlGlobals_0(): WebAppUrlGlobals {
        super.jinit_UrlGlobalsInterface_0();
        this.jfields_WebAppUrlGlobals();
        return this;
    }
    

    isTestingMode(): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<InitInfo | null>(InitInfo.getInstance()).isTesting();
    }
    

    getWebappPath(): string | null {
        return this.path;
    }
    

    setWebappPath(path: string | null): void {
        if (JThrowable.pending !== null) return;
        path = path;
        this.isWebappPathSet = true;
    }
    

    getTestHtmlPath(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<InitInfo | null>(InitInfo.getInstance()).getTestHtmlPath();
    }
    

    getMainPath(): string | null {
        if (JThrowable.pending !== null) return null;
        let mainPath: string | null = jnp<InitInfo | null>(InitInfo.getInstance()).getMainPath(); if (JThrowable.pending !== null) return null;
        if (!jnp<StringValidationUtil | null>(StringValidationUtil.getInstance()).isEmpty(mainPath)) { if (JThrowable.pending !== null) return null;
            return mainPath;
        } else { if (JThrowable.pending !== null) return null; if (this.isWebappPathSet) {
            return this.getWebappPath();
        } else {
            { JThrowable.raise(new JException().jinit_JException_1("Webapp Path is not set")); return null; }
        } } if (JThrowable.pending !== null) return null;
        return null;
    }
}

