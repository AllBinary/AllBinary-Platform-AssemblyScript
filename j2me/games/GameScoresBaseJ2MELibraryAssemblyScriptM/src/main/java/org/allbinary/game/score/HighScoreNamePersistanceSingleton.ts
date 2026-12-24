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
// package org.allbinary.game.score
// import java.io.ByteArrayInputStream
// import java.io.ByteArrayOutputStream
// import java.io.DataInputStream
// import java.io.DataOutputStream
// import javax.microedition.rms.RecordEnumeration
// import javax.microedition.rms.RecordStore
// import javax.microedition.rms.RecordStoreException
// import org.allbinary.TsUtil
// import org.allbinary.game.GameInfo
// import org.allbinary.game.configuration.persistance.NullRecordComparator
// import org.allbinary.game.configuration.persistance.NullRecordFilter
// import org.allbinary.game.configuration.persistance.NullRecordStore
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.java.exception.ExceptionUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.persistance.PlatformRecordIdUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class HighScoreNamePersistanceSingleton extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.HighScoreNamePersistanceSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HighScoreNamePersistanceSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); HighScoreNamePersistanceSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HighScoreNamePersistanceSingleton.jclinitDone = true;
        HighScoreNamePersistanceSingleton.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: HighScoreNamePersistanceSingleton | null = null;
    static get SINGLETON(): HighScoreNamePersistanceSingleton | null {
        HighScoreNamePersistanceSingleton.jclinit();
        return HighScoreNamePersistanceSingleton.jv_SINGLETON;
    }
    static set SINGLETON(value: HighScoreNamePersistanceSingleton | null) {
        HighScoreNamePersistanceSingleton.jclinit();
        HighScoreNamePersistanceSingleton.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        HighScoreNamePersistanceSingleton.jv_SINGLETON = new HighScoreNamePersistanceSingleton().jinit_HighScoreNamePersistanceSingleton_0();
    }
    logUtil: LogUtil | null = null;
    tsUtil: TsUtil | null = null;
    commonStrings: CommonStrings | null = null;
    platformRecordIdUtil: PlatformRecordIdUtil | null = null;
    RECORD_ID: string | null = null;
    name: string | null = null;
    nameBasicArrayList: BasicArrayList | null = null;

    jfields_HighScoreNamePersistanceSingleton(): void {
    this.logUtil = LogUtil.getInstance();
    this.tsUtil = TsUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.platformRecordIdUtil = PlatformRecordIdUtil.getInstance();
    this.RECORD_ID = "_SN";
    this.name = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.nameBasicArrayList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_HighScoreNamePersistanceSingleton_0(): HighScoreNamePersistanceSingleton {
        super.jinit_JObject_0();
        this.jfields_HighScoreNamePersistanceSingleton();
        return this;
    }
    

    static getInstance(): HighScoreNamePersistanceSingleton | null {
        return HighScoreNamePersistanceSingleton.SINGLETON;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        { const jt = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING; if (JThrowable.pending !== null) return; this.name = jt; }; if (JThrowable.pending !== null) return;
    }
    

    deleteAll(abeClientInformation: AbeClientInformationInterface | null, gameInfo: GameInfo | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = this.nameBasicArrayList!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            let integer: JInteger | null = changetype<JInteger | null>(JArrays.get(this.nameBasicArrayList!.objectArray, index)); if (JThrowable.pending !== null) return;
            this.delete_(abeClientInformation, gameInfo, integer!.intValue()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.clear(); if (JThrowable.pending !== null) return;
    }
    

    getRecordId(abeClientInformation: AbeClientInformationInterface | null): string | null {
        if (JThrowable.pending !== null) return null;
        return this.platformRecordIdUtil!.getRecordId(abeClientInformation, this.RECORD_ID);
    }
    

    delete_(abeClientInformation: AbeClientInformationInterface | null, gameInfo: GameInfo | null, deleteId: i32): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append("Deleting: ")).appendint(deleteId)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).delete_); } if (JThrowable.pending !== null) break;
            { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            jnn(recordStore).deleteRecord(deleteId); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); break; } } while (false);
        }
        { const jfin_N70165 = JThrowable.take();
            if (recordStore != null) {
                PreLogUtil.put("Closing RecordStore", this, this.commonStrings!.delete_); if (JThrowable.pending !== null) return;
                recordStore!.closeRecordStore(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N70165;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    getIds(): BasicArrayList | null {
        return this.nameBasicArrayList;
    }
    

    load(abeClientInformation: AbeClientInformationInterface | null, gameInfo: GameInfo | null): string | null {
        if (JThrowable.pending !== null) return null;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { let jrv_N70709: string | null = null;do {
            if (this.name == jnn(StringUtil.getInstance()).EMPTY_STRING) { if (JThrowable.pending !== null) break;
                let LOADING_ID: string | null = "Loading id: ";
                { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
                let recordEnum: RecordEnumeration | null = jnn(recordStore).enumerateRecords(NullRecordFilter.NULL_RECORD_FILTER, NullRecordComparator.NULL_RECORD_COMPARATOR, true); if (JThrowable.pending !== null) break;
                let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) break;
                let recordAsBytes: StaticArray<i8> | null = null;
                let byteArrayInputStream: JByteArrayInputStream | null = null;
                let inputStream: JDataInputStream | null = null;
                while ((jnn(recordEnum).hasNextElement()) && JThrowable.pending === null) {
                    let id: i32 = jnn(recordEnum).nextRecordId(); if (JThrowable.pending !== null) break;
                    { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append(LOADING_ID)).appendint(id)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).LOAD); } if (JThrowable.pending !== null) break;
                    { const jt = jnn(this.tsUtil).getRecord(recordStore, id); if (JThrowable.pending !== null) break; recordAsBytes = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = new JByteArrayInputStream().jinit_JByteArrayInputStream_1(recordAsBytes); if (JThrowable.pending !== null) break; byteArrayInputStream = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = new JDataInputStream().jinit_JDataInputStream_1(byteArrayInputStream); if (JThrowable.pending !== null) break; inputStream = jt; }; if (JThrowable.pending !== null) break;
                    while ((jnn(inputStream).available() > 0) && JThrowable.pending === null) {
                        { const jt = jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break; this.name = jt; }; if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(smallIntegerSingletonFactory).getAt(id); if (JThrowable.pending !== null) break; jnn(this.nameBasicArrayList).add(jarg1); } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.save(abeClientInformation, gameInfo, this.name); if (JThrowable.pending !== null) break;
            this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.commonStrings!.EXCEPTION_LABEL)).append(jnp<ExceptionUtil | null>(ExceptionUtil.getInstance()).getStackTrace(e))), this, this.commonStrings!.LOAD); if (JThrowable.pending !== null) break; } while (false);
        }
        { const jfin_N70712 = JThrowable.take();
            do {
                if (recordStore != null) {
                    PreLogUtil.put("Closing RecordStore", this, this.commonStrings!.LOAD); if (JThrowable.pending !== null) break;
                    recordStore!.closeRecordStore(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) {
                let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.LOAD, e); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null; if (JThrowable.pending === null) JThrowable.pending = jfin_N70712;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return jrv_N70709; } if (JThrowable.pending !== null) return null; }
        return this.name;
    }
    

    save(abeClientInformation: AbeClientInformationInterface | null, gameInfo: GameInfo | null, name: string | null): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append("Saving: ")).append(name)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).SAVE); } if (JThrowable.pending !== null) break;
            { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let byteArrayOutputStream: JByteArrayOutputStream | null = new JByteArrayOutputStream().jinit_JByteArrayOutputStream_0(); if (JThrowable.pending !== null) break;
            let outputStream: JDataOutputStream | null = new JDataOutputStream().jinit_JDataOutputStream_1(byteArrayOutputStream); if (JThrowable.pending !== null) break;
            jnn(outputStream).writeUTF(name); if (JThrowable.pending !== null) break;
            let savedGameBytes: StaticArray<i8> | null = jnn(byteArrayOutputStream).toByteArray(); if (JThrowable.pending !== null) break;
            jnn(recordStore).addRecord(savedGameBytes, 0, JArrays.len(savedGameBytes)); if (JThrowable.pending !== null) break;
            this.name = name;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.SAVE, e); if (JThrowable.pending !== null) break; } while (false);
        }
        { const jfin_N72121 = JThrowable.take();
            do {
                if (recordStore != null) {
                    PreLogUtil.put("Closing RecordStore", this, this.commonStrings!.SAVE); if (JThrowable.pending !== null) break;
                    recordStore!.closeRecordStore(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) {
                let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.SAVE, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N72121;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
}

