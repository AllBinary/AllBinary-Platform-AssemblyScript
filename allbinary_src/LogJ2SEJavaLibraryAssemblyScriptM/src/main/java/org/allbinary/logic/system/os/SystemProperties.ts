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
// package org.allbinary.logic.system.os
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonSeps
// import org.allbinary.string.CommonStrings

@global export class SystemProperties extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.os.SystemProperties";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SystemProperties.jclinitDone) return;
        const jsaved = JThrowable.take(); SystemProperties.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SystemProperties.jclinitDone = true;
        SystemProperties.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SystemProperties | null = null;
    static get instance(): SystemProperties | null {
        SystemProperties.jclinit();
        return SystemProperties.jv_instance;
    }
    static set instance(value: SystemProperties | null) {
        SystemProperties.jclinit();
        SystemProperties.jv_instance = value;
    }
    static jclinit_instance(): void {
        SystemProperties.jv_instance = new SystemProperties().jinit_SystemProperties_0();
    }
    commonStrings: CommonStrings | null = null;
    OS_NAME: string | null = null;
    OS_ARCH: string | null = null;
    OS_VERSION: string | null = null;
    USER_HOME: string | null = null;

    jfields_SystemProperties(): void {
    this.commonStrings = CommonStrings.getInstance();
    this.OS_NAME = "os.name";
    this.OS_ARCH = "os.arch";
    this.OS_VERSION = "os.version";
    this.USER_HOME = "user.home";
    }
    

    static getInstance(): SystemProperties | null {
        return SystemProperties.instance;
    }
    

    jinit_SystemProperties_0(): SystemProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_SystemProperties();
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return JSystem.getProperty(this.OS_NAME);
    }
    

    getArch(): string | null {
        if (JThrowable.pending !== null) return null;
        return JSystem.getProperty(this.OS_ARCH);
    }
    

    getVersion(): string | null {
        if (JThrowable.pending !== null) return null;
        return JSystem.getProperty(this.OS_VERSION);
    }
    

    getUserHomePath(): string | null {
        if (JThrowable.pending !== null) return null;
        return JSystem.getProperty(this.USER_HOME);
    }
    

    getJavaHome(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = JSystem.getProperty("java.java.home"); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getJavaHome()", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getTempDir(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = JSystem.getProperty("java.io.tmpdir"); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getTempDir()", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getLibraryPath(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = JSystem.getProperty("java.library.path"); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getLibraryPath()", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getClassPath(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = JSystem.getProperty("java.class.path"); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getClassPath()", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getUserHome(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = JSystem.getProperty("user.home"); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getUserHome()", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getUserDir(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = JSystem.getProperty("user.dir"); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getUserDir()", e); if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    printUsage(anyType: Object | null): void {
        if (JThrowable.pending !== null) return;
        JSystem.println(jstr(JObject.jtoString(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append("Usage: java -cp ")).append(this.getClassPath())).append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE)).append(jnp(JObject.jclassOf(anyType)).getName())))); if (JThrowable.pending !== null) return;
    }
}

