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
        const jsaved = JThrowable.take(); InstallerInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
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
        InstallerInfo.jv_PACKAGE = jnp<PATH_GLOBALS | null>(PATH_GLOBALS.getInstance()).INIT_PATH;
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
        InstallerInfo.jv_userName = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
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
        InstallerInfo.jv_password = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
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
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_InstallerInfo();
        return this;
    }
    

    write(): void {
        if (JThrowable.pending !== null) return;
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(jstr(URLGLOBALS.getMainPath()) + jstr(InstallerInfo.PACKAGE), InstallerInfo.INITFILENAME); if (JThrowable.pending !== null) return;
        do {
            let newFile: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) break;
            jnn(newFile).createNewFile(); if (JThrowable.pending !== null) break;
            let dataOutputStream: AbDataOutputStream | null = jnn(DataOutputStreamFactory.getInstance()).getInstanceForAbFile(newFile); if (JThrowable.pending !== null) break;
            let cryptedUserName: StaticArray<i8> | null = JString.getBytes0(jsnn(jnn(new WeakCrypt().jinit_WeakCrypt_1(1)).encrypt(this.getUserName()))); if (JThrowable.pending !== null) break;
            let cryptedPassword: StaticArray<i8> | null = JString.getBytes0(jsnn(jnn(new WeakCrypt().jinit_WeakCrypt_1(2)).encrypt(this.getPassword()))); if (JThrowable.pending !== null) break;
            { const jarg1 = DatabaseEncoder.encode(cryptedUserName); if (JThrowable.pending !== null) break; jnn(dataOutputStream).writeUTF(jarg1); } if (JThrowable.pending !== null) break;
            { const jarg1 = DatabaseEncoder.encode(cryptedPassword); if (JThrowable.pending !== null) break; jnn(dataOutputStream).writeUTF(jarg1); } if (JThrowable.pending !== null) break;
            InstallerInfo.hasRead = false; if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return;
                this.logUtil!.putF("Failed", this, "write"); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            { JThrowable.raise(e); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    read(): void {
        if (JThrowable.pending !== null) return;
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(jstr(URLGLOBALS.getMainPath()) + jstr(InstallerInfo.PACKAGE), InstallerInfo.INITFILENAME); if (JThrowable.pending !== null) return;
        do {
            let file: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) break;
            if (jnn(file).isFile()) { if (JThrowable.pending !== null) break;
                let iFile: AbFileLocalInputStream | null = new AbFileLocalInputStream().jinit_AbFileLocalInputStream_1(file); if (JThrowable.pending !== null) break;
                let iData: AbDataInputStream | null = new AbDataInputStream().jinit_AbDataInputStream_1(iFile); if (JThrowable.pending !== null) break;
                let decryptedUserName: string | null = JString.new1(DatabaseEncoder.decode(jnn(iData).readUTF())); if (JThrowable.pending !== null) break;
                let decryptedPassword: string | null = JString.new1(DatabaseEncoder.decode(jnn(iData).readUTF())); if (JThrowable.pending !== null) break;
                this.setUserName(jnn(new WeakCrypt().jinit_WeakCrypt_1(1)).decrypt(decryptedUserName)); if (JThrowable.pending !== null) break;
                this.setPassword(jnn(new WeakCrypt().jinit_WeakCrypt_1(2)).decrypt(decryptedPassword)); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                if (jnn(LogConfigTypes.LOGGING).contains(jnn(LogConfigTypeFactory.getInstance()).PRELOADER)) { if (JThrowable.pending !== null) break;
                    { const jarg1 = jstr("Not a File - Failed Loading: ") + jstr(JObject.jtoString(FILEABPATH)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, "read"); } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return;
                this.logUtil!.putF("Failed", this, "read"); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    static setHasRead(value: bool): void {
        if (JThrowable.pending !== null) return;
        InstallerInfo.hasRead = value;
    }
    

    setUserName(userName: string | null): void {
        if (JThrowable.pending !== null) return;
        InstallerInfo.userName = userName;
    }
    

    setPassword(password: string | null): void {
        if (JThrowable.pending !== null) return;
        InstallerInfo.password = password;
    }
    

    updateIfNeeded(): void {
        if (JThrowable.pending !== null) return;
        if (!InstallerInfo.hasRead) {
            InstallerInfo.hasRead = true;
            this.read(); if (JThrowable.pending !== null) return;
            if (InstallerInfo.userName == null || InstallerInfo.password == null) {
                if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADER)) { if (JThrowable.pending !== null) return;
                    this.logUtil!.putF("Failed", this, "updateIfNeeded"); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getUserName(): string | null {
        if (JThrowable.pending !== null) return null;
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        return InstallerInfo.userName;
    }
    

    getPassword(): string | null {
        if (JThrowable.pending !== null) return null;
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        return InstallerInfo.password;
    }
    

    isValid(userName: string | null, password: string | null): bool {
        if (JThrowable.pending !== null) return false;
        this.updateIfNeeded(); if (JThrowable.pending !== null) return false;
        if (InstallerInfo.userName != null && JString.compareTo1(InstallerInfo.userName, userName) == 0 && InstallerInfo.password != null && JString.compareTo1(InstallerInfo.password, password) == 0) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

