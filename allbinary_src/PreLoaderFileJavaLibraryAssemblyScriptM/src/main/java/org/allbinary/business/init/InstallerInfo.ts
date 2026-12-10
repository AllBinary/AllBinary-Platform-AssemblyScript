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
// package org.allbinary.business.init
// import org.allbinary.globals.PATH_GLOBALS
// import org.allbinary.globals.URLGLOBALS
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.io.AbDataInputStream
// import org.allbinary.logic.io.AbDataOutputStream
// import org.allbinary.logic.io.AbFileLocalInputStream
// import org.allbinary.logic.io.DataOutputStreamFactory
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.path.AbPath
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.system.security.crypt.DatabaseEncoder
// import org.allbinary.logic.system.security.crypt.WeakCrypt
// import org.allbinary.logic.communication.log.config.type.LogConfigTypeFactory
// import org.allbinary.logic.communication.log.config.type.LogConfigTypes

@global export class InstallerInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.business.init.InstallerInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InstallerInfo.jclinitDone) return;
        InstallerInfo.jclinitDone = true;
        InstallerInfo.jclinit_instance(); if (JThrowable.pending !== null) return;
        InstallerInfo.jclinit_PACKAGE(); if (JThrowable.pending !== null) return;
        InstallerInfo.jclinit_userName(); if (JThrowable.pending !== null) return;
        InstallerInfo.jclinit_password(); if (JThrowable.pending !== null) return;
        InstallerInfo.jclinit_hasRead(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: InstallerInfo | null = null;
    static get instance(): InstallerInfo | null {
        InstallerInfo.jclinit();
        return InstallerInfo.jv_instance;
    }
    static set instance(value: InstallerInfo | null) {
        InstallerInfo.jclinit();
        InstallerInfo.jv_instance = value;
    }
    static jclinit_instance(): void {
        InstallerInfo.jv_instance = new InstallerInfo().jinit_InstallerInfo_0();
    }
    @lazy static readonly INITFILENAME: string | null = "installerdata.dat";
    @lazy static jv_PACKAGE: string | null = null;
    static get PACKAGE(): string | null {
        InstallerInfo.jclinit();
        return InstallerInfo.jv_PACKAGE;
    }
    static set PACKAGE(value: string | null) {
        InstallerInfo.jclinit();
        InstallerInfo.jv_PACKAGE = value;
    }
    static jclinit_PACKAGE(): void {
        InstallerInfo.jv_PACKAGE = PATH_GLOBALS.getInstance()!.INIT_PATH;
    }
    @lazy static jv_userName: string | null = null;
    static get userName(): string | null {
        InstallerInfo.jclinit();
        return InstallerInfo.jv_userName;
    }
    static set userName(value: string | null) {
        InstallerInfo.jclinit();
        InstallerInfo.jv_userName = value;
    }
    static jclinit_userName(): void {
        InstallerInfo.jv_userName = StringUtil.getInstance()!.EMPTY_STRING;
    }
    @lazy static jv_password: string | null = null;
    static get password(): string | null {
        InstallerInfo.jclinit();
        return InstallerInfo.jv_password;
    }
    static set password(value: string | null) {
        InstallerInfo.jclinit();
        InstallerInfo.jv_password = value;
    }
    static jclinit_password(): void {
        InstallerInfo.jv_password = StringUtil.getInstance()!.EMPTY_STRING;
    }
    @lazy static jv_hasRead: bool = false;
    static get hasRead(): bool {
        InstallerInfo.jclinit();
        return InstallerInfo.jv_hasRead;
    }
    static set hasRead(value: bool) {
        InstallerInfo.jclinit();
        InstallerInfo.jv_hasRead = value;
    }
    static jclinit_hasRead(): void {
        InstallerInfo.jv_hasRead = false;
    }
    logUtil: LogUtil | null = null;

    jfields_InstallerInfo(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    jinit_InstallerInfo_0(): InstallerInfo {
        super.jinit_JObject_0();
        this.jfields_InstallerInfo();
        return this;
    }
    

    write(): void {
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(jstr(URLGLOBALS.getMainPath()) + jstr(InstallerInfo.PACKAGE), InstallerInfo.INITFILENAME); if (JThrowable.pending !== null) return;
        do {
            let newFile: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) break;
            newFile!.createNewFile(); if (JThrowable.pending !== null) break;
            let dataOutputStream: AbDataOutputStream | null = DataOutputStreamFactory.getInstance()!.getInstanceForAbFile(newFile); if (JThrowable.pending !== null) break;
            let cryptedUserName: StaticArray<i8> | null = JString.getBytes0(new WeakCrypt().jinit_WeakCrypt_1(1)!.encrypt(this.getUserName())); if (JThrowable.pending !== null) break;
            let cryptedPassword: StaticArray<i8> | null = JString.getBytes0(new WeakCrypt().jinit_WeakCrypt_1(2)!.encrypt(this.getPassword())); if (JThrowable.pending !== null) break;
            dataOutputStream!.writeUTF(DatabaseEncoder.encode(cryptedUserName)); if (JThrowable.pending !== null) break;
            dataOutputStream!.writeUTF(DatabaseEncoder.encode(cryptedPassword)); if (JThrowable.pending !== null) break;
            InstallerInfo.hasRead = false;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(LogConfigTypeFactory.getInstance()!.PRELOADERERROR)) {
                this.logUtil!.putF("Failed", this, "write"); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            { JThrowable.raise(e); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    read(): void {
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(jstr(URLGLOBALS.getMainPath()) + jstr(InstallerInfo.PACKAGE), InstallerInfo.INITFILENAME); if (JThrowable.pending !== null) return;
        do {
            let file: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) break;
            if (file!.isFile()) {
                let iFile: AbFileLocalInputStream | null = new AbFileLocalInputStream().jinit_AbFileLocalInputStream_1(file); if (JThrowable.pending !== null) break;
                let iData: AbDataInputStream | null = new AbDataInputStream().jinit_AbDataInputStream_1(iFile); if (JThrowable.pending !== null) break;
                let decryptedUserName: string | null = JString.new1(DatabaseEncoder.decode(iData!.readUTF())); if (JThrowable.pending !== null) break;
                let decryptedPassword: string | null = JString.new1(DatabaseEncoder.decode(iData!.readUTF())); if (JThrowable.pending !== null) break;
                this.setUserName(new WeakCrypt().jinit_WeakCrypt_1(1)!.decrypt(decryptedUserName)); if (JThrowable.pending !== null) break;
                this.setPassword(new WeakCrypt().jinit_WeakCrypt_1(2)!.decrypt(decryptedPassword)); if (JThrowable.pending !== null) break;
            } else {
                if (LogConfigTypes.LOGGING!.contains(LogConfigTypeFactory.getInstance()!.PRELOADER)) {
                    this.logUtil!.putF(jstr("Not a File - Failed Loading: ") + jstr(JObject.jtoString(FILEABPATH)), this, "read"); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(LogConfigTypeFactory.getInstance()!.PRELOADERERROR)) {
                this.logUtil!.putF("Failed", this, "read"); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    static setHasRead(value: bool): void {
        InstallerInfo.hasRead = value;
    }
    

    setUserName(userName: string | null): void {
        InstallerInfo.userName = userName;
    }
    

    setPassword(password: string | null): void {
        InstallerInfo.password = password;
    }
    

    updateIfNeeded(): void {
        if (!InstallerInfo.hasRead) {
            InstallerInfo.hasRead = true;
            this.read(); if (JThrowable.pending !== null) return;
            if (InstallerInfo.userName == null || InstallerInfo.password == null) {
                if (LogConfigTypes.LOGGING!.contains(LogConfigTypeFactory.getInstance()!.PRELOADER)) {
                    this.logUtil!.putF("Failed", this, "updateIfNeeded"); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getUserName(): string | null {
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        return InstallerInfo.userName;
    }
    

    getPassword(): string | null {
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        return InstallerInfo.password;
    }
    

    isValid(userName: string | null, password: string | null): bool {
        this.updateIfNeeded(); if (JThrowable.pending !== null) return false;
        if (InstallerInfo.userName != null && JString.compareTo1(InstallerInfo.userName, userName) == 0 && InstallerInfo.password != null && JString.compareTo1(InstallerInfo.password, password) == 0) {
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

