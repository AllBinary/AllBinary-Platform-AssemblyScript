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
// package org.allbinary.logic.io.file
// import java.nio.channels.FileChannel
// import java.nio.channels.FileLock
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.io.AbFileOutputStream
// import org.allbinary.logic.io.StreamUtil

@global export class FileLockUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.FileLockUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FileLockUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); FileLockUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FileLockUtil.jclinitDone = true;
        FileLockUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FileLockUtil | null = null;
    static get instance(): FileLockUtil | null {
        FileLockUtil.jclinit();
        return FileLockUtil.jv_instance;
    }
    static set instance(value: FileLockUtil | null) {
        FileLockUtil.jclinit();
        FileLockUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        FileLockUtil.jv_instance = new FileLockUtil().jinit_FileLockUtil_0();
    }
    logUtil: LogUtil | null = null;

    jfields_FileLockUtil(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    static getInstance(): FileLockUtil | null {
        return FileLockUtil.instance;
    }
    

    jinit_FileLockUtil_0(): FileLockUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_FileLockUtil();
        return this;
    }
    

    getAll(vector: BasicArrayList | null, isReturnOnFailure: bool): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let fileLockVector: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = vector!.size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let file: AbFile | null = changetype<AbFile | null>(vector!.get(index)); if (JThrowable.pending !== null) return null;
            let fileLock: FileLock | null = this.getLock_1_AbFile(file); if (JThrowable.pending !== null) return null;
            if (fileLock != null) {
                this.logUtil!.putF(jstr("File Lock Obtained: ") + jstr(file!.getAbsolutePath()), this, "getAll"); if (JThrowable.pending !== null) return null;
                fileLockVector!.add(fileLock); if (JThrowable.pending !== null) return null;
            } else if (isReturnOnFailure) {
                this.logUtil!.putF(jstr("Total Locks Obtained: ") + jstr(fileLockVector!.size()), this, "getAll"); if (JThrowable.pending !== null) return null;
                return fileLockVector;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        this.logUtil!.putF(jstr("Total Locks Obtained: ") + jstr(fileLockVector!.size()), this, "getAll"); if (JThrowable.pending !== null) return null;
        return fileLockVector;
    }
    

    getAllPossible(vector: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.getAll(vector, false);
    }
    

    getAllOrNone(vector: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let fileLockVector: BasicArrayList | null = this.getAll(vector, true); if (JThrowable.pending !== null) return null;
        if (vector!.size() != fileLockVector!.size()) { if (JThrowable.pending !== null) return null;
            return new BasicArrayListD().jinit_BasicArrayListD_0();
        } else { if (JThrowable.pending !== null) return null;
            return fileLockVector;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getLock_1_AbFile(file: AbFile | null): FileLock | null {
        if (JThrowable.pending !== null) return null;
        { let jrv_N69508: FileLock | null = null;do {
            { jrv_N69508 = this.getLock_1_AbFileOutputStream(AbFileOutputStream.createFromAbFileAppend(file, true)); if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Exception returns null", this, "getLock", e); if (JThrowable.pending !== null) break;
            { jrv_N69508 = null; if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; } } while (false);
        }
        { const jfin_N69511 = JThrowable.take(); if (JThrowable.pending === null) JThrowable.pending = jfin_N69511;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return jrv_N69508; } if (JThrowable.pending !== null) return null; }
        return null;
    }
    

    getLock_1_AbFileOutputStream(fileOutputStream: AbFileOutputStream | null): FileLock | null {
        if (JThrowable.pending !== null) return null;
        { let jrv_N69715: FileLock | null = null;do {
            let fileLock: FileLock | null = this.getLock_1_FileChannel(jnn(fileOutputStream).getChannel()); if (JThrowable.pending !== null) break;
            { jrv_N69715 = fileLock; if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Exception returns null", this, "getLock", e); if (JThrowable.pending !== null) break;
            { jrv_N69715 = null; if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; } } while (false);
        }
        { const jfin_N69718 = JThrowable.take();
            this.logUtil!.putF("Finally - Closing FileOutputStream", this, "getLock"); if (JThrowable.pending !== null) return null;
            jnp<StreamUtil | null>(StreamUtil.getInstance()).close(fileOutputStream); if (JThrowable.pending !== null) return null; if (JThrowable.pending === null) JThrowable.pending = jfin_N69718;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return jrv_N69715; } if (JThrowable.pending !== null) return null; }
        return null;
    }
    

    getLock_1_FileChannel(fileChannel: FileChannel | null): FileLock | null {
        if (JThrowable.pending !== null) return null;
        { let jrv_N70022: FileLock | null = null;do {
            let fileLock: FileLock | null = jnn(fileChannel).tryLock(); if (JThrowable.pending !== null) break;
            { jrv_N70022 = fileLock; if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Exception returns null", this, "getLock", e); if (JThrowable.pending !== null) break;
            { jrv_N70022 = null; if (JThrowable.pending === null) JThrowable.pending = JThrowable.RETURN_SIGNAL; break; } } while (false);
        }
        { const jfin_N70025 = JThrowable.take();
            this.logUtil!.putF("Finally - Closing FileChannel", this, "getLock"); if (JThrowable.pending !== null) return null;
            fileChannel!.close(); if (JThrowable.pending !== null) return null; if (JThrowable.pending === null) JThrowable.pending = jfin_N70025;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return jrv_N70022; } if (JThrowable.pending !== null) return null; }
        return null;
    }
}

