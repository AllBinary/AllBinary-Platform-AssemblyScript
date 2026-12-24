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
// package org.allbinary.game.input
// import java.io.ByteArrayInputStream
// import java.io.ByteArrayOutputStream
// import java.io.DataInputStream
// import java.io.DataOutputStream
// import javax.microedition.rms.RecordEnumeration
// import javax.microedition.rms.RecordStore
// import org.allbinary.TsUtil
// import org.allbinary.game.configuration.persistance.BasicPersitance
// import org.allbinary.game.configuration.persistance.NullRecordComparator
// import org.allbinary.game.configuration.persistance.NullRecordFilter
// import org.allbinary.game.configuration.persistance.NullRecordStore
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.HashtableUtil
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

//GameInputPersistanceLibrary
@global export class InputPersistance extends BasicPersitance {

    jclassName(): string {
        return "org.allbinary.game.input.InputPersistance";
    }
    tsUtil: TsUtil | null = null;
    hashtableUtil: HashtableUtil | null = null;

    jfields_InputPersistance(): void {
    this.tsUtil = TsUtil.getInstance();
    this.hashtableUtil = HashtableUtil.getInstance();
    }
    

    jinit_InputPersistance_1(name: string | null): InputPersistance {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicPersitance_1(name);
        this.jfields_InputPersistance();
        return this;
    }
    

    loadAll(abeClientInformation: AbeClientInformationInterface | null): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let recordEnum: RecordEnumeration | null = jnn(recordStore).enumerateRecords(NullRecordFilter.NULL_RECORD_FILTER, NullRecordComparator.NULL_RECORD_COMPARATOR, true); if (JThrowable.pending !== null) break;
            let gameActionInputId: i64 = 0;
            let inputId: i64 = 0;
            let gameActionInput: Input | null = null;
            let input: Input | null = null;
            let hashtable: ABHashtable | null = null;
            let gameKeyFactory: GameKeyMappingFactory | null = GameKeyMappingFactory.getInstance(); if (JThrowable.pending !== null) break;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            let inputFactory: InputFactory | null = InputFactory.getInstance(); if (JThrowable.pending !== null) break;
            let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) break;
            let stdUtil: StdUtil | null = StdUtil.getInstance(); if (JThrowable.pending !== null) break;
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
                    { const jt = jnn(stdUtil).createHashtable(); if (JThrowable.pending !== null) break; hashtable = jt; }; if (JThrowable.pending !== null) break;
                    let value: i32 = 0;
                    while ((jnn(inputStream).available() > 0) && JThrowable.pending === null) {
                        let gameActionInputIdAsString: string | null = jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break;
                        { const jt = JInteger.parseInt1(gameActionInputIdAsString); if (JThrowable.pending !== null) break; value = jt; }; if (JThrowable.pending !== null) break;
                        gameActionInputId = (<i64>(value));
                        jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break;
                        { const jt = JInteger.parseInt1(jnn(inputStream).readUTF()); if (JThrowable.pending !== null) break; value = jt; }; if (JThrowable.pending !== null) break;
                        inputId = (<i64>(value));
                        { const jt = jnn(gameKeyFactory).getGameKey((<i32>(gameActionInputId))); if (JThrowable.pending !== null) break; gameActionInput = jt; }; if (JThrowable.pending !== null) break;
                        { const jt = jnn(inputFactory).getInstanceById((<i32>(inputId))); if (JThrowable.pending !== null) break; input = jt; }; if (JThrowable.pending !== null) break;
                        if (input == jnn(inputFactory).NO_INPUT || gameActionInput == null) { if (JThrowable.pending !== null) break;
                            { const jarg1 = jnn(stringBuffer).length(); if (JThrowable.pending !== null) break; jnn(stringBuffer).delete_(0, jarg1); } if (JThrowable.pending !== null) break;
                            if (input == jnn(inputFactory).NO_INPUT) { if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).append(jnn(this.persistanceStrings).ERROR_LOADING_ID); if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).appendlong(inputId); if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).append(jnn(this.persistanceStrings).GAME_ACTION_INPUT); if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).appendlong(gameActionInputId); if (JThrowable.pending !== null) break;
                                PreLogUtil.put(JObject.jtoString(stringBuffer), this, jnn(this.persistanceStrings).LOAD_ALL); if (JThrowable.pending !== null) break;
                            } if (JThrowable.pending !== null) break;
                            if (gameActionInput == null) {
                                { const jarg1 = jnn(stringBuffer).length(); if (JThrowable.pending !== null) break; jnn(stringBuffer).delete_(0, jarg1); } if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).append(jnn(this.persistanceStrings).ERROR_LOADING); if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).appendlong(gameActionInputId); if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).append(jnn(this.persistanceStrings).ID); if (JThrowable.pending !== null) break;
                                jnn(stringBuffer).appendlong(inputId); if (JThrowable.pending !== null) break;
                                PreLogUtil.put(JObject.jtoString(stringBuffer), this, jnn(this.persistanceStrings).LOAD_ALL); if (JThrowable.pending !== null) break;
                            } if (JThrowable.pending !== null) break;
                        } else { if (JThrowable.pending !== null) break;
                        } if (JThrowable.pending !== null) break;
                        jnn(hashtable).put(input, gameActionInput); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    jnn(this.valueList).add(hashtable); if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(smallIntegerSingletonFactory).getAt(id); if (JThrowable.pending !== null) break; jnn(this.idList).add(jarg1); } if (JThrowable.pending !== null) break;
                } else {
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); break; } } while (false);
        }
        { const jfin_N69734 = JThrowable.take();
            if (recordStore != null) {
                PreLogUtil.put(this.persistanceStrings!.CLOSING_RECORDSTORE, this, this.persistanceStrings!.LOAD_ALL); if (JThrowable.pending !== null) return;
                recordStore!.closeRecordStore(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N69734;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    save(abeClientInformation: AbeClientInformationInterface | null, hashtable: ABHashtable | null): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            PreLogUtil.put(JObject.jtoString(jnn(jnn(stringBuffer).append(jnn(this.persistanceStrings).SAVING)).append(jnn(StringUtil.getInstance()).toString1(hashtable))), this, jnn(this.commonStrings).SAVE); if (JThrowable.pending !== null) break;
            { const jt = RecordStore.openRecordStore(this.getRecordId(abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let byteArrayOutputStream: JByteArrayOutputStream | null = new JByteArrayOutputStream().jinit_JByteArrayOutputStream_0(); if (JThrowable.pending !== null) break;
            let outputStream: JDataOutputStream | null = new JDataOutputStream().jinit_JDataOutputStream_1(byteArrayOutputStream); if (JThrowable.pending !== null) break;
            let gameActionInput: Input | null = null;
            let list: BasicArrayList | null = null;
            let input: Input | null = null;
            let savedGameBytes: StaticArray<i8> | null = null;
            let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) break;
            let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) break;
            let inputObjectArray: StaticArray<Object | null> | null = jnn(this.hashtableUtil).getKeysAsArray(hashtable); if (JThrowable.pending !== null) break;
            let size: i32 = JArrays.len(inputObjectArray); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; index < size; index++) {
                { const jt = changetype<Input | null>(JArrays.getn(inputObjectArray, index)); if (JThrowable.pending !== null) break; gameActionInput = jt; }; if (JThrowable.pending !== null) break;
                { const jt = changetype<BasicArrayList | null>(jnn(hashtable).get(changetype<Object | null>(JArrays.getn(inputObjectArray, index)))); if (JThrowable.pending !== null) break; list = jt; }; if (JThrowable.pending !== null) break;
                for (let index2: i32 = 0; (index2 < jnn(list).size()) && JThrowable.pending === null; index2++) {
                    let gameActionInputIdAsString: string | null = JObject.jtoString(jnn(smallIntegerSingletonFactory).getAt(jnn(gameActionInput).getId())); if (JThrowable.pending !== null) break;
                    jnn(outputStream).writeUTF(gameActionInputIdAsString); if (JThrowable.pending !== null) break;
                    jnn(outputStream).writeUTF(jnn(commonSeps).EQUALS); if (JThrowable.pending !== null) break;
                    { const jt = changetype<Input | null>(JArrays.getn(jnn(list).objectArray, index2)); if (JThrowable.pending !== null) break; input = jt; }; if (JThrowable.pending !== null) break;
                    let inputIdAsString: string | null = JObject.jtoString(jnn(smallIntegerSingletonFactory).getAt(jnn(input).getId())); if (JThrowable.pending !== null) break;
                    jnn(outputStream).writeUTF(inputIdAsString); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            { const jt = jnn(byteArrayOutputStream).toByteArray(); if (JThrowable.pending !== null) break; savedGameBytes = jt; }; if (JThrowable.pending !== null) break;
            jnn(recordStore).addRecord(savedGameBytes, 0, JArrays.len(savedGameBytes)); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); break; } } while (false);
        }
        { const jfin_N72252 = JThrowable.take();
            if (recordStore != null) {
                PreLogUtil.put(this.persistanceStrings!.CLOSING_RECORDSTORE, this, this.commonStrings!.SAVE); if (JThrowable.pending !== null) return;
                recordStore!.closeRecordStore(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N72252;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
}

