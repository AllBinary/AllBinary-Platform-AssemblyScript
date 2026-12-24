/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.logic.io.file
// import org.allbinary.string.CommonSeps

@global export class FileUnamedUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.FileUnamedUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FileUnamedUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); FileUnamedUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FileUnamedUtil.jclinitDone = true;
        FileUnamedUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FileUnamedUtil | null = null;
    static get instance(): FileUnamedUtil | null {
        FileUnamedUtil.jclinit();
        return FileUnamedUtil.jv_instance;
    }
    static set instance(value: FileUnamedUtil | null) {
        FileUnamedUtil.jclinit();
        FileUnamedUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        FileUnamedUtil.jv_instance = new FileUnamedUtil().jinit_FileUnamedUtil_0();
    }
    commonSeps: CommonSeps | null = null;

    jfields_FileUnamedUtil(): void {
    this.commonSeps = CommonSeps.getInstance();
    }

    jinit_FileUnamedUtil_0(): FileUnamedUtil {
        super.jinit_JObject_0();
        this.jfields_FileUnamedUtil();
        return this;
    }
    

    static getInstance(): FileUnamedUtil | null {
        return FileUnamedUtil.instance;
    }
    

    process(string: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        let simplifiedString: string | null = JString.toLowerCase0(string); if (JThrowable.pending !== null) return null;
        { const jt = JString.replace2(simplifiedString, this.commonSeps!.SPACE, this.commonSeps!.UNDERSCORE); if (JThrowable.pending !== null) return null; simplifiedString = jt; }; if (JThrowable.pending !== null) return null;
        { const jt = JString.replace2(simplifiedString, this.commonSeps!.DASH, this.commonSeps!.UNDERSCORE); if (JThrowable.pending !== null) return null; simplifiedString = jt; }; if (JThrowable.pending !== null) return null;
        return simplifiedString;
    }
}

