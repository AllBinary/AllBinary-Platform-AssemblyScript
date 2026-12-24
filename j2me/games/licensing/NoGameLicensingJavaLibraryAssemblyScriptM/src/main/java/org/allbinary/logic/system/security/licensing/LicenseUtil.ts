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
// package org.allbinary.logic.system.security.licensing
// import javax.microedition.lcdui.CommandListener

@global export class LicenseUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LicenseUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LicenseUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LicenseUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LicenseUtil.jclinitDone = true;
        LicenseUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LicenseUtil | null = null;
    static get instance(): LicenseUtil | null {
        LicenseUtil.jclinit();
        return LicenseUtil.jv_instance;
    }
    static set instance(value: LicenseUtil | null) {
        LicenseUtil.jclinit();
        LicenseUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LicenseUtil.jv_instance = new LicenseUtil().jinit_LicenseUtil_0();
    }

    jinit_LicenseUtil_0(): LicenseUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): LicenseUtil | null {
        return LicenseUtil.instance;
    }
    

    init(): void {
    }
    

    isRunning(): bool {
        return false;
    }
    

    setRunning(running: bool): void {
    }
    

    shouldWait(commandListener: CommandListener | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.isRunning();
    }
}

