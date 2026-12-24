/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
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
// import java.io.File
// import java.io.FileInputStream
// import java.io.InputStream
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonStrings

//J2SEForJ2ME
@global export class AbFileSystem extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.AbFileSystem";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbFileSystem.jclinitDone) return;
        const jsaved = JThrowable.take(); AbFileSystem.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AbFileSystem.jclinitDone = true;
        AbFileSystem.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AbFileSystem | null = null;
    static get instance(): AbFileSystem | null {
        AbFileSystem.jclinit();
        return AbFileSystem.jv_instance;
    }
    static set instance(value: AbFileSystem | null) {
        AbFileSystem.jclinit();
        AbFileSystem.jv_instance = value;
    }
    static jclinit_instance(): void {
        AbFileSystem.jv_instance = new AbFileSystem().jinit_AbFileSystem_0();
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;

    jfields_AbFileSystem(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    }

    jinit_AbFileSystem_0(): AbFileSystem {
        super.jinit_JObject_0();
        this.jfields_AbFileSystem();
        return this;
    }
    

    static getInstance(): AbFileSystem | null {
        return AbFileSystem.instance;
    }
    

    isDirectoryOrFile(path: string | null): bool {
        if (JThrowable.pending !== null) return false;
        let file: JFile | null = new JFile().jinit_JFile_1(path); if (JThrowable.pending !== null) return false;
        return file!.isDirectory() || file!.isFile();
    }
    

    isDirectory(path: string | null): bool {
        if (JThrowable.pending !== null) return false;
        return new JFile().jinit_JFile_1(path)!.isDirectory();
    }
    

    getFilesAsStringArrayForPath(currentDirPath: string | null): StaticArray<string | null> | null {
        if (JThrowable.pending !== null) return null;
        let file: JFile | null = new JFile().jinit_JFile_1(currentDirPath); if (JThrowable.pending !== null) return null;
        if (file!.exists()) { if (JThrowable.pending !== null) return null;
            return file!.list();
        } else { if (JThrowable.pending !== null) return null;
            return jnp<StringUtil | null>(StringUtil.getInstance()).getArrayInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    readAsString_1(fileName: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        let bytes: StaticArray<i8> | null = new StaticArray<i8>(1000000);
        return this.readAsString_2(fileName, bytes);
    }
    

    readAsString_2(fileName: string | null, bytes: StaticArray<i8> | null): string | null {
        if (JThrowable.pending !== null) return null;
        let closeable: Object | null = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT; if (JThrowable.pending !== null) return null;
        { let jrv_N68455: string | null = null;do {
            let idFile: JInputStream | null = new JFileInputStream().jinit_JFileInputStream_1(fileName); if (JThrowable.pending !== null) break;
            closeable = idFile;
            let size: i32 = jnn(idFile).read1(bytes); if (JThrowable.pending !== null) break;
            if (size > 0) {
                { jrv_N68455 = JString.new3(bytes, 0, size); if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; }
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "readAsString", e); if (JThrowable.pending !== null) break; } while (false);
        }
        { const jfin_N68458 = JThrowable.take();
            this.close(closeable); if (JThrowable.pending !== null) return null; if (JThrowable.pending === null) JThrowable.pending = jfin_N68458;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return jrv_N68455; } if (JThrowable.pending !== null) return null; }
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    close(closeable: Object | null): bool {
        if (JThrowable.pending !== null) return false;
        do {
            if (closeable != null) {
                let inputStream: JInputStream | null = (changetype<JInputStream | null>(closeable));
                jnn(inputStream).close(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return true;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CLOSE, e); if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    static main(args: StaticArray<string | null> | null): void {
        if (JThrowable.pending !== null) return;
        let isDirectory: bool = jnp(AbFileSystem.getInstance()).isDirectory("c:"); if (JThrowable.pending !== null) return;
        JSystem.println(jstr(jstr("isDirectory: ") + jstr(isDirectory))); if (JThrowable.pending !== null) return;
    }
}

