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
// import java.io.DataInputStream
// import java.io.EOFException
// import java.io.IOException
// import javax.microedition.rms.RecordComparator
// import javax.microedition.rms.RecordEnumeration
// import javax.microedition.rms.RecordStore
// import javax.microedition.rms.RecordStoreException
// import javax.microedition.rms.RecordStoreNotFoundException
// import org.allbinary.TsUtil
// import org.allbinary.game.GameInfo
// import org.allbinary.game.configuration.persistance.NullRecordComparator
// import org.allbinary.game.configuration.persistance.NullRecordFilter
// import org.allbinary.game.configuration.persistance.NullRecordStore
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.persistance.PlatformRecordIdUtil
// import org.allbinary.string.CommonSeps
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class RecordStoreHighScores extends HighScores {

    jclassName(): string {
        return "org.allbinary.game.score.RecordStoreHighScores";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RecordStoreHighScores.jclinitDone) return;
        const jsaved = JThrowable.take(); RecordStoreHighScores.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RecordStoreHighScores.jclinitDone = true;
        RecordStoreHighScores.jclinit_hashTable(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_hashTable: ABHashtable | null = null;
    static get hashTable(): ABHashtable | null {
        RecordStoreHighScores.jclinit();
        return RecordStoreHighScores.jv_hashTable;
    }
    static set hashTable(value: ABHashtable | null) {
        RecordStoreHighScores.jclinit();
        RecordStoreHighScores.jv_hashTable = value;
    }
    static jclinit_hashTable(): void {
        RecordStoreHighScores.jv_hashTable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    platformRecordIdUtil: PlatformRecordIdUtil | null = null;
    tsUtil: TsUtil | null = null;
    RECORD_ID: string | null = null;
    MAXHIGHSCORES: i32 = 0;
    gameInfo: GameInfo | null = null;
    abeClientInformation: AbeClientInformationInterface | null = null;
    recordComparatorInterface: RecordComparator | null = null;

    jfields_RecordStoreHighScores(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.platformRecordIdUtil = PlatformRecordIdUtil.getInstance();
    this.tsUtil = TsUtil.getInstance();
    this.RECORD_ID = "_HS";
    this.MAXHIGHSCORES = 100;
    
    
    
    }
    

    jinit_RecordStoreHighScores_6(abeClientInformation: AbeClientInformationInterface | null, gameInfo: GameInfo | null, name: string | null, heading: string | null, columnTwoHeading: string | null, recordComparatorInterface: RecordComparator | null): RecordStoreHighScores {
        if (JThrowable.pending !== null) return this;
        super.jinit_HighScores_3(name, heading, columnTwoHeading);
        this.jfields_RecordStoreHighScores();
        this.abeClientInformation = abeClientInformation;
        this.gameInfo = gameInfo;
        this.recordComparatorInterface = recordComparatorInterface;
        this.load(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    static getInstance6(abeClientInformation: AbeClientInformationInterface | null, gameInfo: GameInfo | null, highScoreName: string | null, heading: string | null, columnTwoHeading: string | null, recordComparatorInterface: RecordComparator | null): HighScores | null {
        if (JThrowable.pending !== null) return null;
        let highScoresCanBeNull: Object | null = changetype<Object | null>(RecordStoreHighScores.hashTable!.get(changetype<Object | null>(highScoreName))); if (JThrowable.pending !== null) return null;
        if (highScoresCanBeNull == null) {
            let highScores: HighScores | null = new RecordStoreHighScores().jinit_RecordStoreHighScores_6(abeClientInformation, gameInfo, highScoreName, heading, columnTwoHeading, recordComparatorInterface); if (JThrowable.pending !== null) return null;
            RecordStoreHighScores.hashTable!.put(highScores!.getName(), highScores); if (JThrowable.pending !== null) return null;
            return highScores;
        } if (JThrowable.pending !== null) return null;
        return changetype<HighScores | null>(highScoresCanBeNull);
    }
    

    getRecordId(abeClientInformation: AbeClientInformationInterface | null): string | null {
        if (JThrowable.pending !== null) return null;
        return this.platformRecordIdUtil!.getRecordId(abeClientInformation, JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).UNDERSCORE)).append(this.getName())).append(this.RECORD_ID)));
    }
    

    addHighScore(newHighScore: HighScore | null): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append("Adding HighScore: ")).appendlong(jnn(newHighScore).getScore())); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).ADD); } if (JThrowable.pending !== null) break;
            if (this.isTooManyHighScores()) { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF("Removing Lowest Score", this, jnn(this.commonStrings).ADD); if (JThrowable.pending !== null) break;
                this.removeLowestHighScore(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            { const jt = RecordStore.openRecordStore(this.getRecordId(this.abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let highScoreBytes: StaticArray<i8> | null = jnn(newHighScore).getAsBytes(); if (JThrowable.pending !== null) break;
            let recordId: i32 = jnn(recordStore).addRecord(highScoreBytes, 0, JArrays.len(highScoreBytes)); if (JThrowable.pending !== null) break;
            this.load(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) { do {
            let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.ADD, e); if (JThrowable.pending !== null) break; } while (false);
        } else if (JThrowable.pending != null && JThrowable.pending instanceof JIOException) { do {
            let e: JIOException | null = changetype<JIOException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.ADD, e); if (JThrowable.pending !== null) break; } while (false);
        } else if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.ADD, e); if (JThrowable.pending !== null) break; } while (false);
        }
        { const jfin_N71258 = JThrowable.take();
            do {
                if (recordStore != null) {
                    PreLogUtil.put("Closing RecordStore", this, this.commonStrings!.ADD); if (JThrowable.pending !== null) break;
                    recordStore!.closeRecordStore(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) {
                let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.ADD, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N71258;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    removeLowestHighScore(): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jt = RecordStore.openRecordStore(this.getRecordId(this.abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            let recordEnum: RecordEnumeration | null = jnn(recordStore).enumerateRecords(NullRecordFilter.NULL_RECORD_FILTER, NullRecordComparator.NULL_RECORD_COMPARATOR, true); if (JThrowable.pending !== null) break;
            let scoreComparator: ScoreComparator | null = (changetype<ScoreComparator | null>(this.recordComparatorInterface));
            let bestHighScore: HighScore | null = new HighScore().jinit_HighScore_4(-1, "none", GameInfo.NONE, jnn(scoreComparator).getBestScore()); if (JThrowable.pending !== null) break;
            let recordAsBytes: StaticArray<i8> | null = null;
            let byteArrayInputStream: JByteArrayInputStream | null = null;
            let inputStream: JDataInputStream | null = null;
            while ((jnn(recordEnum).hasNextElement()) && JThrowable.pending === null) {
                let id: i32 = jnn(recordEnum).nextRecordId(); if (JThrowable.pending !== null) break;
                { const jt = jnn(this.tsUtil).getRecord(recordStore, id); if (JThrowable.pending !== null) break; recordAsBytes = jt; }; if (JThrowable.pending !== null) break;
                if (recordAsBytes != null) {
                    { const jt = new JByteArrayInputStream().jinit_JByteArrayInputStream_1(recordAsBytes); if (JThrowable.pending !== null) break; byteArrayInputStream = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = new JDataInputStream().jinit_JDataInputStream_1(byteArrayInputStream); if (JThrowable.pending !== null) break; inputStream = jt; }; if (JThrowable.pending !== null) break;
                    let name: string | null = jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break;
                    let nextScore: i64 = jnn(inputStream).readLong(); if (JThrowable.pending !== null) break;
                    let nextCurrentHighScore: HighScore | null = new HighScore().jinit_HighScore_4(id, name, GameInfo.NONE, nextScore); if (JThrowable.pending !== null) break;
                    if (jnn(this.recordComparatorInterface).compare(jnn(nextCurrentHighScore).getAsBytes(), jnn(bestHighScore).getAsBytes()) == RecordComparator_JStatics.FOLLOWS) { if (JThrowable.pending !== null) break;
                        bestHighScore = nextCurrentHighScore;
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (jnn(bestHighScore).getId() != -1) { if (JThrowable.pending !== null) break;
                { const jarg1 = JObject.jtoString(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append("Removing Lowest HighScore: ")).appendlong(jnn(bestHighScore).getScore())); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).LOAD); } if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(bestHighScore).getId(); if (JThrowable.pending !== null) break; jnn(recordStore).deleteRecord(jarg1); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) { do {
            let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "removeLowestHighScore", e); if (JThrowable.pending !== null) break; } while (false);
        } else if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "removeLowestHighScore", e); if (JThrowable.pending !== null) break; } while (false);
        }
        { const jfin_N72340 = JThrowable.take();
            do {
                if (recordStore != null) {
                    PreLogUtil.put("Closing RecordStore", this, "removeLowestHighScore"); if (JThrowable.pending !== null) break;
                    recordStore!.closeRecordStore(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) {
                let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "removeLowestHighScore", e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N72340;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    load(): void {
        if (JThrowable.pending !== null) return;
        let recordStore: RecordStore | null = NullRecordStore.NULL_RECORD_STORE;
        { do {
            { const jt = RecordStore.openRecordStore(this.getRecordId(this.abeClientInformation), true); if (JThrowable.pending !== null) break; recordStore = jt; }; if (JThrowable.pending !== null) break;
            this.setList(new BasicArrayListD().jinit_BasicArrayListD_0()); if (JThrowable.pending !== null) break;
            let recordEnum: RecordEnumeration | null = jnn(recordStore).enumerateRecords(NullRecordFilter.NULL_RECORD_FILTER, NullRecordComparator.NULL_RECORD_COMPARATOR, true); if (JThrowable.pending !== null) break;
            let recordAsBytes: StaticArray<i8> | null = null;
            let byteArrayInputStream: JByteArrayInputStream | null = null;
            let inputStream: JDataInputStream | null = null;
            while ((jnn(recordEnum).hasNextElement()) && JThrowable.pending === null) {
                let id: i32 = jnn(recordEnum).nextRecordId(); if (JThrowable.pending !== null) break;
                { const jt = jnn(this.tsUtil).getRecord(recordStore, id); if (JThrowable.pending !== null) break; recordAsBytes = jt; }; if (JThrowable.pending !== null) break;
                if (recordAsBytes != null) {
                    { const jt = new JByteArrayInputStream().jinit_JByteArrayInputStream_1(recordAsBytes); if (JThrowable.pending !== null) break; byteArrayInputStream = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = new JDataInputStream().jinit_JDataInputStream_1(byteArrayInputStream); if (JThrowable.pending !== null) break; inputStream = jt; }; if (JThrowable.pending !== null) break;
                    do {
                        let name: string | null = jnn(inputStream).readUTF(); if (JThrowable.pending !== null) break;
                        let score: i64 = jnn(inputStream).readLong(); if (JThrowable.pending !== null) break;
                        let newHighScore: HighScore | null = new HighScore().jinit_HighScore_4(id, name, GameInfo.NONE, score); if (JThrowable.pending !== null) break;
                        let list: BasicArrayList | null = this.getList(); if (JThrowable.pending !== null) break;
                        let size: i32 = jnn(list).size(); if (JThrowable.pending !== null) break;
                        let lastIndex: i32 = size;
                        for (let index: i32 = 0; index < size; index++) {
                            let highScore: HighScore | null = changetype<HighScore | null>(JArrays.getn(jnn(list).objectArray, index)); if (JThrowable.pending !== null) break;
                            if (jnn(this.recordComparatorInterface).compare(jnn(newHighScore).getAsBytes(), jnn(highScore).getAsBytes()) == RecordComparator_JStatics.PRECEDES) { if (JThrowable.pending !== null) break;
                                lastIndex = index;
                                break;
                            } if (JThrowable.pending !== null) break;
                        } if (JThrowable.pending !== null) break;
                        jnn(list).addAt(lastIndex, newHighScore); if (JThrowable.pending !== null) break;
                    } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof JEOFException) {
                        let e: JEOFException | null = changetype<JEOFException | null>(JThrowable.take());
                        jnn(this.logUtil).put("EOF", this, jnn(this.commonStrings).LOAD, e); if (JThrowable.pending !== null) break;
                        { JThrowable.raise(e); break; }
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreNotFoundException) { do {
            let e: RecordStoreNotFoundException | null = changetype<RecordStoreNotFoundException | null>(JThrowable.take());
            this.logUtil!.put("No High Scores", this, this.commonStrings!.LOAD, e); if (JThrowable.pending !== null) break; } while (false);
        } else if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) { do {
            let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.UNKNOWN, this, this.commonStrings!.LOAD, e); if (JThrowable.pending !== null) break; } while (false);
        } else if (JThrowable.pending != null && JThrowable.pending instanceof JIOException) { do {
            let e: JIOException | null = changetype<JIOException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.UNKNOWN, this, this.commonStrings!.LOAD, e); if (JThrowable.pending !== null) break; } while (false);
        } else if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) { do {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.UNKNOWN, this, this.commonStrings!.LOAD, e); if (JThrowable.pending !== null) break; } while (false);
        }
        { const jfin_N73903 = JThrowable.take();
            do {
                if (recordStore != null) {
                    PreLogUtil.put("Closing RecordStore", this, this.commonStrings!.LOAD); if (JThrowable.pending !== null) break;
                    recordStore!.closeRecordStore(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof RecordStoreException) {
                let e: RecordStoreException | null = changetype<RecordStoreException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.LOAD, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N73903;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
    

    isTooManyHighScores(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getList() != null && jnp(this.getList()).size() < this.MAXHIGHSCORES) { if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("HighScores RecordStore Max Reached: ")).appendint(this.MAXHIGHSCORES)), this, "isTooManyHighScores"); if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isBestScore(newHighScore: HighScore | null): bool {
        if (JThrowable.pending !== null) return false;
        do {
            if (!this.isTooManyHighScores()) { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF("Slot Available for a High Score", this, "isBestScore"); if (JThrowable.pending !== null) break;
                return true;
            } else { if (JThrowable.pending !== null) break;
                let list: BasicArrayList | null = this.getList(); if (JThrowable.pending !== null) break;
                let size: i32 = jnn(list).size(); if (JThrowable.pending !== null) break;
                for (let index: i32 = 0; index < size; index++) {
                    let highScore: HighScore | null = changetype<HighScore | null>(JArrays.getn(jnn(list).objectArray, index)); if (JThrowable.pending !== null) break;
                    if (jnn(this.recordComparatorInterface).compare(jnn(newHighScore).getAsBytes(), jnn(highScore).getAsBytes()) == RecordComparator_JStatics.FOLLOWS) { if (JThrowable.pending !== null) break;
                        jnn(this.logUtil).putF("Obtained a High Score", this, "isBestScore"); if (JThrowable.pending !== null) break;
                        return true;
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            jnn(this.logUtil).putF("Not a High Score", this, "isBestScore"); if (JThrowable.pending !== null) break;
            return false;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.ADD, e); if (JThrowable.pending !== null) return false;
            { JThrowable.raise(e); return false; }
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(super.toString()); if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = this.getList(); if (JThrowable.pending !== null) return null;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let highScore: HighScore | null = changetype<HighScore | null>(JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(highScore!.getScoreString()); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).COMMA_SEP); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

