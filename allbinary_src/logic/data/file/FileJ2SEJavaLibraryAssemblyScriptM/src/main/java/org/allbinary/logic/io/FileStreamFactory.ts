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
// package org.allbinary.logic.io
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.path.AbPath

@global export class FileStreamFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.FileStreamFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FileStreamFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); FileStreamFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FileStreamFactory.jclinitDone = true;
        FileStreamFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: Object | null = null;
    static get SINGLETON(): Object | null {
        FileStreamFactory.jclinit();
        return FileStreamFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: Object | null) {
        FileStreamFactory.jclinit();
        FileStreamFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        FileStreamFactory.jv_SINGLETON = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getInstance(): FileStreamFactory | null {
        if (JThrowable.pending !== null) return null;
        if (FileStreamFactory.SINGLETON == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new FileStreamFactory().jinit_FileStreamFactory_0(); if (JThrowable.pending !== null) return null; FileStreamFactory.SINGLETON = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<FileStreamFactory | null>(FileStreamFactory.SINGLETON);
    }
    

    jinit_FileStreamFactory_0(): FileStreamFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getFileInputStreamInstance(path: string | null, fileName: string | null): AbFileInputStream | null {
        if (JThrowable.pending !== null) return null;
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(path, fileName); if (JThrowable.pending !== null) return null;
        let file: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) return null;
        return AbFileInputStream.createFromAbFile(file);
    }
    

    getFileOutputStreamInstance(path: string | null, fileName: string | null): AbFileOutputStream | null {
        if (JThrowable.pending !== null) return null;
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(path, fileName); if (JThrowable.pending !== null) return null;
        let file: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) return null;
        if (file!.exists()) { if (JThrowable.pending !== null) return null;
            file!.delete_(); if (JThrowable.pending !== null) return null;
            file!.createNewFile(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return AbFileOutputStream.createFromAbFile(file);
    }
    

    delete_(path: string | null, fileName: string | null): void {
        if (JThrowable.pending !== null) return;
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(path, fileName); if (JThrowable.pending !== null) return;
        let file: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) return;
        file!.delete_(); if (JThrowable.pending !== null) return;
    }
}

