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
// package org.allbinary.content
// import javax.microedition.lcdui.Command

@global export class NotificationUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.content.NotificationUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NotificationUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); NotificationUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NotificationUtil.jclinitDone = true;
        NotificationUtil.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NotificationUtil | null = null;
    static get SINGLETON(): NotificationUtil | null {
        NotificationUtil.jclinit();
        return NotificationUtil.jv_SINGLETON;
    }
    static set SINGLETON(value: NotificationUtil | null) {
        NotificationUtil.jclinit();
        NotificationUtil.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NotificationUtil.jv_SINGLETON = new NotificationUtil().jinit_NotificationUtil_0();
    }

    jinit_NotificationUtil_0(): NotificationUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): NotificationUtil | null {
        return NotificationUtil.SINGLETON;
    }
    

    notify(command: Command | null, resource: string | null, message: string | null): void {
    }
}

