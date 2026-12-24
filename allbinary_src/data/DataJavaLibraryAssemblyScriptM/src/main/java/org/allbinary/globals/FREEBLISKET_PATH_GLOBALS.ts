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
// import org.allbinary.logic.io.path.AbPathData
// import org.allbinary.logic.string.StringMaker

@global export class FREEBLISKET_PATH_GLOBALS extends JObject {

    jclassName(): string {
        return "org.allbinary.globals.FREEBLISKET_PATH_GLOBALS";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FREEBLISKET_PATH_GLOBALS.jclinitDone) return;
        const jsaved = JThrowable.take(); FREEBLISKET_PATH_GLOBALS.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FREEBLISKET_PATH_GLOBALS.jclinitDone = true;
        FREEBLISKET_PATH_GLOBALS.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FREEBLISKET_PATH_GLOBALS | null = null;
    static get instance(): FREEBLISKET_PATH_GLOBALS | null {
        FREEBLISKET_PATH_GLOBALS.jclinit();
        return FREEBLISKET_PATH_GLOBALS.jv_instance;
    }
    static set instance(value: FREEBLISKET_PATH_GLOBALS | null) {
        FREEBLISKET_PATH_GLOBALS.jclinit();
        FREEBLISKET_PATH_GLOBALS.jv_instance = value;
    }
    static jclinit_instance(): void {
        FREEBLISKET_PATH_GLOBALS.jv_instance = new FREEBLISKET_PATH_GLOBALS().jinit_FREEBLISKET_PATH_GLOBALS_0();
    }
    INSTALLPATH: string | null = null;
    XSLPATH: string | null = null;
    TEMPLATEPATH: string | null = null;
    STYLEPATH: string | null = null;
    THEMEPATH: string | null = null;
    DBINITPATH: string | null = null;
    LINEDATAPATH: string | null = null;
    CONFIGURATIONPATH: string | null = null;
    USERCONFIGURATIONPATH: string | null = null;
    CONTEXTCONFIGURATIONPATH: string | null = null;
    LICENSEERRORPAGE: string | null = null;
    ERRORPAGE: string | null = null;

    jfields_FREEBLISKET_PATH_GLOBALS(): void {
    
    
    this.TEMPLATEPATH = jstr("template") + jstr(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR);
    this.STYLEPATH = jstr(jstr(this.TEMPLATEPATH) + jstr("style")) + jstr(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR);
    this.THEMEPATH = jstr(jstr(this.STYLEPATH) + jstr("theme")) + jstr(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR);
    this.DBINITPATH = jstr(jstr(jnp<PATH_GLOBALS | null>(PATH_GLOBALS.getInstance()).INIT_PATH) + jstr("db")) + jstr(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR);
    this.LINEDATAPATH = jstr(jstr(jnp<PATH_GLOBALS | null>(PATH_GLOBALS.getInstance()).INIT_PATH) + jstr("lineData")) + jstr(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR);
    
    
    
    this.LICENSEERRORPAGE = "LicensingError.jsp";
    this.ERRORPAGE = "Error.jsp";
    }
    

    static getInstance(): FREEBLISKET_PATH_GLOBALS | null {
        return FREEBLISKET_PATH_GLOBALS.instance;
    }
    

    jinit_FREEBLISKET_PATH_GLOBALS_0(): FREEBLISKET_PATH_GLOBALS {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_FREEBLISKET_PATH_GLOBALS();
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return this;
        stringBuffer!.append("install"); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR); if (JThrowable.pending !== null) return this;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return this; this.INSTALLPATH = jt; }; if (JThrowable.pending !== null) return this;
        stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(jnp<PATH_GLOBALS | null>(PATH_GLOBALS.getInstance()).INIT_PATH); if (JThrowable.pending !== null) return this;
        stringBuffer!.append("views"); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR); if (JThrowable.pending !== null) return this;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return this; this.XSLPATH = jt; }; if (JThrowable.pending !== null) return this;
        stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(this.XSLPATH); if (JThrowable.pending !== null) return this;
        stringBuffer!.append("configuration"); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR); if (JThrowable.pending !== null) return this;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return this; this.CONFIGURATIONPATH = jt; }; if (JThrowable.pending !== null) return this;
        stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(this.CONFIGURATIONPATH); if (JThrowable.pending !== null) return this;
        stringBuffer!.append("user"); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR); if (JThrowable.pending !== null) return this;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return this; this.USERCONFIGURATIONPATH = jt; }; if (JThrowable.pending !== null) return this;
        stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(this.CONFIGURATIONPATH); if (JThrowable.pending !== null) return this;
        stringBuffer!.append("context"); if (JThrowable.pending !== null) return this;
        stringBuffer!.append(jnp<AbPathData | null>(AbPathData.getInstance()).SEPARATOR); if (JThrowable.pending !== null) return this;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return this; this.CONTEXTCONFIGURATIONPATH = jt; }; if (JThrowable.pending !== null) return this;
        stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return this;
        return this;
    }
}

