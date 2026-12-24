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
// package org.allbinary.game.score.remote
// import java.util.Enumeration
// import org.allbinary.util.BasicArrayList
// import org.allbinary.game.GameInfo
// import org.allbinary.game.score.HighScore
// import org.allbinary.game.score.HighScores
// import org.allbinary.game.score.RemoteErrorHighScoresSingletonFactory
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.system.SoftwareInformation
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.EnumerationUtil

@global export class RemoteHighScores extends HighScores {

    jclassName(): string {
        return "org.allbinary.game.score.remote.RemoteHighScores";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RemoteHighScores.jclinitDone) return;
        const jsaved = JThrowable.take(); RemoteHighScores.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RemoteHighScores.jclinitDone = true;
        RemoteHighScores.jclinit_hashTable(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_hashTable: ABHashtable | null = null;
    static get hashTable(): ABHashtable | null {
        RemoteHighScores.jclinit();
        return RemoteHighScores.jv_hashTable;
    }
    static set hashTable(value: ABHashtable | null) {
        RemoteHighScores.jclinit();
        RemoteHighScores.jv_hashTable = value;
    }
    static jclinit_hashTable(): void {
        RemoteHighScores.jv_hashTable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    logUtil: LogUtil | null = null;
    enumerationUtil: EnumerationUtil | null = null;
    abeClientInformation: AbeClientInformationInterface | null = null;
    softwareInformation: SoftwareInformation | null = null;
    ascending: JBoolean | null = null;
    ASCENDING: string | null = null;

    jfields_RemoteHighScores(): void {
    this.logUtil = LogUtil.getInstance();
    this.enumerationUtil = EnumerationUtil.getInstance();
    
    
    this.ascending = null;
    this.ASCENDING = "ASCENDING";
    }
    

    jinit_RemoteHighScores_7(abeClientInformation: AbeClientInformationInterface | null, softwareInformation: SoftwareInformation | null, gameInfo: GameInfo | null, heading: string | null, columnTwoHeading: string | null, ascending: JBoolean | null, preload: bool): RemoteHighScores {
        if (JThrowable.pending !== null) return this;
        super.jinit_HighScores_3(JObject.jtoString(gameInfo), heading, columnTwoHeading);
        this.jfields_RemoteHighScores(); if (JThrowable.pending !== null) return this;
        this.abeClientInformation = abeClientInformation;
        this.softwareInformation = softwareInformation;
        this.setAscending(ascending); if (JThrowable.pending !== null) return this;
        if (preload) {
            jnp<RemoteHighScoresProcessorInterface | null>(RemoteHighScoresProcessorFactory.getInstance()).process(this, this.abeClientInformation, gameInfo); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    static getInstance6(abeClientInformation: AbeClientInformationInterface | null, softwareInformation: SoftwareInformation | null, gameInfo: GameInfo | null, heading: string | null, columnTwoHeading: string | null, isAscending: JBoolean | null): HighScores | null {
        if (JThrowable.pending !== null) return null;
        return RemoteHighScores.getInstancePreload(abeClientInformation, softwareInformation, gameInfo, heading, columnTwoHeading, isAscending, true);
    }
    

    static getInstancePreload(abeClientInformation: AbeClientInformationInterface | null, softwareInformation: SoftwareInformation | null, gameInfo: GameInfo | null, heading: string | null, columnTwoHeading: string | null, isAscending: JBoolean | null, preload: bool): HighScores | null {
        if (JThrowable.pending !== null) return null;
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return null;
        do {
            let highScores: HighScores | null = changetype<HighScores | null>(jnn(RemoteHighScores.hashTable).get(gameInfo)); if (JThrowable.pending !== null) break;
            if (highScores == null) {
                { const jt = new RemoteHighScores().jinit_RemoteHighScores_7(abeClientInformation, softwareInformation, gameInfo, heading, columnTwoHeading, isAscending, preload); if (JThrowable.pending !== null) break; highScores = jt; }; if (JThrowable.pending !== null) break;
                jnn(RemoteHighScores.hashTable).put(gameInfo, highScores); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return highScores;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            logUtil!.put(commonStrings!.EXCEPTION, RemoteErrorHighScoresSingletonFactory.getInstance(), commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
            return RemoteErrorHighScoresSingletonFactory.getInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    addHighScore(newHighScore: HighScore | null): void {
        if (JThrowable.pending !== null) return;
        jnp<RemoteHighScoresSubmissionProcessorInterface | null>(RemoteHighScoresSubmissionProcessorFactory.getInstance()).process(this, this.abeClientInformation, newHighScore); if (JThrowable.pending !== null) return;
    }
    

    update(hashtable: ABHashtable | null): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getList()).clear(); if (JThrowable.pending !== null) return;
        let vector: BasicArrayList | null = changetype<BasicArrayList | null>(hashtable!.get(changetype<Object | null>(jnp<RemoteHighScoresData | null>(RemoteHighScoresData.getInstance()).HIGH_SCORES))); if (JThrowable.pending !== null) return;
        if (vector != null) {
            let size: i32 = vector!.size(); if (JThrowable.pending !== null) return;
            for (let index: i32 = 0; index < size; index++) {
                let highScoreVector: BasicArrayList | null = changetype<BasicArrayList | null>(vector!.get(index)); if (JThrowable.pending !== null) return;
                let displayName: string | null = changetype<string | null>(highScoreVector!.get(0)); if (JThrowable.pending !== null) return;
                let score: string | null = changetype<string | null>(highScoreVector!.get(1)); if (JThrowable.pending !== null) return;
                let longScore: i64 = JLong.parseLong1(score); if (JThrowable.pending !== null) return;
                let highScore: HighScore | null = new HighScore().jinit_HighScore_4(-1, displayName, null, longScore); if (JThrowable.pending !== null) return;
                jnp(this.getList()).add(highScore); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            let NEXT_ELEMENT: string | null = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).NEXT)).append("Element: ")); if (JThrowable.pending !== null) return;
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            let enumeration: JEnumeration | null = changetype<JEnumeration | null>(hashtable!.elements()); if (JThrowable.pending !== null) return;
            let nextElement: Object | null = null;
            while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
                { const jt = this.enumerationUtil!.nextElement(enumeration); if (JThrowable.pending !== null) return; nextElement = jt; }; if (JThrowable.pending !== null) return;
                this.logUtil!.putF(jstr(NEXT_ELEMENT) + jstr(nextElement), this, commonStrings!.PROCESS); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setAscending(ascending: JBoolean | null): void {
        if (JThrowable.pending !== null) return;
        this.ascending = ascending;
    }
    

    getAscending(): JBoolean | null {
        return this.ascending;
    }
    

    getSoftwareInformation(): SoftwareInformation | null {
        return this.softwareInformation;
    }
}

