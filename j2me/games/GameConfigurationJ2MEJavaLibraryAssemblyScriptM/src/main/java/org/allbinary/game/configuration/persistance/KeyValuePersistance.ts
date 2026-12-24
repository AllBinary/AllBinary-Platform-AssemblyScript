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
// package org.allbinary.game.configuration.persistance
// import java.io.ByteArrayInputStream
// import java.io.ByteArrayOutputStream
// import java.io.DataInputStream
// import java.io.DataOutputStream
// import javax.microedition.rms.RecordEnumeration
// import javax.microedition.rms.RecordStore
// import org.allbinary.TsUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.HashtableUtil

@global export class KeyValuePersistance extends BasicPersitance {

    jclassName(): string {
        return "org.allbinary.game.configuration.persistance.KeyValuePersistance";
    }
    tsUtil: TsUtil | null = null;

    jfields_KeyValuePersistance(): void {
    this.tsUtil = TsUtil.getInstance();
    }
    

    jinit_KeyValuePersistance_1(recordId: string | null): KeyValuePersistance {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicPersitance_1(recordId);
        this.jfields_KeyValuePersistance();
        return this;
    }
    

    loadAll(abeClientInformation: AbeClientInformationInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.loadAllSize(abeClientInformation, 1); if (JThrowable.pending !== null) return;
    }
    

    loadAllSize(abeClientInformation: AbeClientInformationInterface | null, size: i32): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let recordEnum: RecordEnumeration | null = jnn(recordStore).enumerateRecords(NullRecordFilter.NULL_RECORD_FILTER, NullRecordComparator.NULL_RECORD_COMPARATOR, true); if (JThrowable.pending !== null) break;
            let hashtable: ABHashtable | null = null;
            let name: string | null = null;
            let value: string | null = null;
            let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) break;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            let recordAsBytes: StaticArray<i8> | null = null;
            let byteArrayInputStream: JByteArrayInputStream | null = null;
            let inputStream: JDataInputStream | null = null;
            while ((jnn(recordEnum).hasNextElement()) && JThrowable.pending === null) {
                let id: i32 = jnn(recordEnum).nextRecordId(); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(stringBuffer).length(); if (JThrowable.pending !== null) break; jnn(stringBuffer).delete_(0, jarg1); } if (JThrowable.pending !== null) break;
                { const jarg1 = JObject.jtoString(jnn(jnn(stringBuffer).append(jnn(this.persistanceStrings).LOADING_ID)).appendint(id)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.persistanceStrings).LOAD_ALL); } if (JThrowable.pending !== null) break;
                { const jt = jnn(this.tsUtil).getRecord(recordStore, id); if (JThrowable.pending !== null) break; recordAsBytes = jt; }; if (JThrowable.pending !== null) break;
                if (recordAsBytes != null) {
                    { const jt = new JByteArrayInputStream().jinit_JByteArrayInputStream_1(recordAsBytes); if (JThrowable.pending !== null) break; byteArrayInputStream = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = new JDataInputStream().jinit_JDataInputStream_1(byteArrayInputStream); if (JThrowable.pending !== null) break; inputStream = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = new ABHashtable().jinit_ABHashtable_0(); if (JThrowable.pending !== null) break; hashtable = jt; }; if (JThrowable.pending !== null) break;
                    for (let index: i32 = 0; index < size; index++) {
                        { const jt = jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break; name = jt; }; if (JThrowable.pending !== null) break;
                        jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break;
                        { const jt = jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break; value = jt; }; if (JThrowable.pending !== null) break;
                        jnn(hashtable).put(name, value); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    jnn(this.valueList).add(hashtable); if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(smallIntegerSingletonFactory).getAt(id); if (JThrowable.pending !== null) break; jnn(this.idList).add(jarg1); } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); break; } } while (false);
        }
        { const jfin_N69025 = JThrowable.take();
            if (recordStore != null) {
                PreLogUtil.put(this.persistanceStrings!.CLOSING_RECORDSTORE, this, this.persistanceStrings!.LOAD_ALL); if (JThrowable.pending !== null) return;
                recordStore!.closeRecordStore(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N69025;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    save(abeClientInformation: AbeClientInformationInterface | null, hashtable: ABHashtable | null): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append(jnn(this.persistanceStrings).SAVING)).append(jnn(StringUtil.getInstance()).toString1(hashtable))); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).SAVE); } if (JThrowable.pending !== null) break;
            { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let byteArrayOutputStream: JByteArrayOutputStream | null = new JByteArrayOutputStream().jinit_JByteArrayOutputStream_0(); if (JThrowable.pending !== null) break;
            let outputStream: JDataOutputStream | null = new JDataOutputStream().jinit_JDataOutputStream_1(byteArrayOutputStream); if (JThrowable.pending !== null) break;
            let value: string | null = null;
            let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) break;
            let objectArray: StaticArray<Object | null> | null = jnn(HashtableUtil.getInstance()).getKeysAsArray(hashtable); if (JThrowable.pending !== null) break;
            let anyType: Object | null = null;
            let size: i32 = JArrays.len(objectArray); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; index < size; index++) {
                jnn(outputStream).writeUTF(changetype<string | null>(JArrays.getn(objectArray, index))); if (JThrowable.pending !== null) break;
                jnn(outputStream).writeUTF(jnn(commonSeps).EQUALS); if (JThrowable.pending !== null) break;
                { const jt = changetype<Object | null>(JArrays.getn(objectArray, index)); if (JThrowable.pending !== null) break; anyType = jt; }; if (JThrowable.pending !== null) break;
                { const jt = changetype<string | null>(jnn(hashtable).get(anyType)); if (JThrowable.pending !== null) break; value = jt; }; if (JThrowable.pending !== null) break;
                jnn(outputStream).writeUTF(value); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let tsUtil: TsUtil | null = TsUtil.getInstance(); if (JThrowable.pending !== null) break;
            let savedGameBytes: StaticArray<i8> | null = jnn(tsUtil).getByteArray(JObject.jtoString(byteArrayOutputStream)); if (JThrowable.pending !== null) break;
            jnn(recordStore).addRecord(savedGameBytes, 0, JArrays.len(savedGameBytes)); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); break; } } while (false);
        }
        { const jfin_N70470 = JThrowable.take();
            if (recordStore != null) {
                PreLogUtil.put(this.persistanceStrings!.CLOSING_RECORDSTORE, this, this.commonStrings!.SAVE); if (JThrowable.pending !== null) return;
                recordStore!.closeRecordStore(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N70470;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    get(index: i32): ABHashtable | null {
        let hashtable: ABHashtable | null = changetype<ABHashtable | null>(JArrays.get(this.valueList!.objectArray, index)); if (JThrowable.pending !== null) return null;
        return hashtable;
    }
}

