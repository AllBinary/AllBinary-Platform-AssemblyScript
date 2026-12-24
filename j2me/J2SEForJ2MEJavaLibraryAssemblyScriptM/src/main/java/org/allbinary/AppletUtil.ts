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
// package org.allbinary

//import org.allbinary.logic.communication.log.PreLogUtil;
@global export class AppletUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.AppletUtil";
    }
    @lazy static applet: bool = false;
    

    jinit_AppletUtil_0(): AppletUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static setApplet(): void {
        if (JThrowable.pending !== null) return;
        AppletUtil.applet = true;
    }
    

    static isAppletLoader(anyType: Object | null): bool {
        return AppletUtil.applet;
    }
}

