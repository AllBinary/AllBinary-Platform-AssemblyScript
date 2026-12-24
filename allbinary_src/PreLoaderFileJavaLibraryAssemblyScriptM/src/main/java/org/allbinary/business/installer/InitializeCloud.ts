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
// package org.allbinary.business.installer
// import org.allbinary.globals.PATH_GLOBALS
// import org.allbinary.globals.URLGLOBALS
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.io.AbIOSystem
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.file.FileUtil
// import org.allbinary.logic.io.file.directory.Directory
// import org.allbinary.logic.io.path.AbPath
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList

@global export class InitializeCloud extends JObject {

    jclassName(): string {
        return "org.allbinary.business.installer.InitializeCloud";
    }
    @lazy static readonly CLOUD: string | null = "cloud/";
    @lazy static readonly CLOUD_UPDATE: string | null = "cloudupdate/";
    logUtil: LogUtil | null = null;

    jfields_InitializeCloud(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    jinit_InitializeCloud_0(): InitializeCloud {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_InitializeCloud();
        return this;
    }
    

    initialize(cloud: string | null, overwriteNewer: bool, overwriteAll: bool, current: i32, total: i32): bool {
        if (JThrowable.pending !== null) return false;
        do {
            if (jnn(AbIOSystem.getInstance()).isType("com.vobject.appengine.java.io")) { if (JThrowable.pending !== null) break;
                let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
                { const jarg1 = URLGLOBALS.getWebappPath(); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append(cloud); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(PATH_GLOBALS.getInstance()).DATA_PATH; if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                let path: AbPath | null = new AbPath().jinit_AbPath_2(JObject.jtoString(stringBuffer), jnn(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(stringBuffer).length(); if (JThrowable.pending !== null) break; jnn(stringBuffer).delete_(0, jarg1); } if (JThrowable.pending !== null) break;
                { const jarg1 = URLGLOBALS.getWebappPath(); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                let realPath: AbPath | null = new AbPath().jinit_AbPath_2(JObject.jtoString(stringBuffer), jnn(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) break;
                let file: AbFile | null = AbFile.createAbFileFromAbPath(path); if (JThrowable.pending !== null) break;
                let fileBasicArrayList: BasicArrayList | null = jnn(Directory.getInstance()).search_2_AbFileboolean(file, true); if (JThrowable.pending !== null) break;
                let size: i32 = jnn(fileBasicArrayList).size(); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(stringBuffer).length(); if (JThrowable.pending !== null) break; jnn(stringBuffer).delete_(0, jarg1); } if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append("Searched: "); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(path).toFileSystemString(); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append(" BasicArrayList: "); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).appendint(size); if (JThrowable.pending !== null) break;
                let portion: i32 = jidiv(<i32>(size), <i32>(total)) + 1; if (JThrowable.pending !== null) break;
                let start: i32 = portion * current;
                let end: i32 = start + portion;
                if (end > size) {
                    end = size;
                }
                jnn(stringBuffer).append(" Section: "); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).appendint(start); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append(" - "); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).appendint(end); if (JThrowable.pending !== null) break;
                { const jarg1 = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, "initialize()"); } if (JThrowable.pending !== null) break;
                let nextFile: AbFile | null = null;
                for (let index: i32 = start; index < end; index++) {
                    { const jt = changetype<AbFile | null>(jnn(fileBasicArrayList).get(index)); if (JThrowable.pending !== null) break; nextFile = jt; }; if (JThrowable.pending !== null) break;
                    if (jnn(nextFile).isDirectory()) { if (JThrowable.pending !== null) break;
                    } else { if (JThrowable.pending !== null) break;
                        jnn(FileUtil.getInstance()).copyToCloud_6(nextFile, path, realPath, cloud, overwriteNewer, overwriteAll); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF("Copied Files To Cloud", this, "initialize()"); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return true;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Unable to copy installer files into cloud", this, "initialize()", e); if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

