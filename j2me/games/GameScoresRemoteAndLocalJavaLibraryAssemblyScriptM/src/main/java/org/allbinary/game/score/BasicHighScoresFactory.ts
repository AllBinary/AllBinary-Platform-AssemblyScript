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
// import org.allbinary.thread.ARunnable
// import org.allbinary.game.BasicHighScoresGameInfoFactory
// import org.allbinary.game.GameInfo
// import org.allbinary.game.GameType
// import org.allbinary.game.GameTypeFactory
// import org.allbinary.game.score.remote.RemoteHighScores
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.system.SoftwareInformation
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.thread.SecondaryThreadPool

@global export class BasicHighScoresFactory extends HighScoresBase {

    jclassName(): string {
        return "org.allbinary.game.score.BasicHighScoresFactory";
    }
    logUtil: LogUtil | null = null;
    abeClientInformation: AbeClientInformationInterface | null = null;
    softwareInformation: SoftwareInformation | null = null;
    highScoresArray: StaticArray<HighScores | null> | null = null;
    TOP: string | null = null;
    SCORES: string | null = null;
    PERSONAL_HIGH_SCORES: string | null = null;
    WORLD_TOP_SCORES: string | null = null;
    FETCH: string | null = null;

    jfields_BasicHighScoresFactory(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    this.highScoresArray = new StaticArray<HighScores | null>(2);
    this.TOP = "Top";
    this.SCORES = "Scores";
    this.PERSONAL_HIGH_SCORES = "Personal Top Scores";
    this.WORLD_TOP_SCORES = "World Top Scores";
    this.FETCH = "fetchHighScores";
    }
    

    jinit_BasicHighScoresFactory_2(abeClientInformation: AbeClientInformationInterface | null, softwareInformation: SoftwareInformation | null): BasicHighScoresFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_HighScoresBase_0();
        this.jfields_BasicHighScoresFactory();
        this.abeClientInformation = abeClientInformation;
        this.softwareInformation = softwareInformation;
        return this;
    }
    

    fetchHighScores(gameInfo: GameInfo | null, highScoresResultsListener: HighScoresResultsListener | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF("Getting Remote/Local HighScores", this, this.FETCH); if (JThrowable.pending !== null) return;
        this.fetchHighScoresPreload(gameInfo, highScoresResultsListener, true); if (JThrowable.pending !== null) return;
    }
    

    fetchHighScoresPreload(gameInfo: GameInfo | null, highScoresResultsListener: HighScoresResultsListener | null, preload: bool): void {
        if (JThrowable.pending !== null) return;
        jnp<ThreadPool | null>(SecondaryThreadPool.getInstance()).runTask(new BasicHighScoresFactory_Anon_fetchHighScoresPreload_1().jinit_BasicHighScoresFactory_Anon_fetchHighScoresPreload_1_4(gameInfo, preload, highScoresResultsListener, this)); if (JThrowable.pending !== null) return;
    }
    

    createHighScoresHelper(): HighScoresHelperBaseInterface | null {
        if (JThrowable.pending !== null) return null;
        return new HighScoresHelper2().jinit_HighScoresHelper2_0();
    }
    

    static loaded(index2: i32): bool {
        if (index2 >= 0) {
            return true;
        }
        return false;
    }
}

@global export class BasicHighScoresFactory_Anon_fetchHighScoresPreload_1 extends ARunnable {

    jclassName(): string {
        return "org.allbinary.game.score.BasicHighScoresFactory_Anon_fetchHighScoresPreload_1";
    }
    gameInfo: GameInfo | null = null;
    preload: bool = false;
    highScoresResultsListener: HighScoresResultsListener | null = null;
    jouter: BasicHighScoresFactory | null = null;

    jfields_BasicHighScoresFactory_Anon_fetchHighScoresPreload_1(): void {
        
        
        
        
    }
        

        jinit_BasicHighScoresFactory_Anon_fetchHighScoresPreload_1_4(gameInfo: GameInfo | null, preload: bool, highScoresResultsListener: HighScoresResultsListener | null, jouter: BasicHighScoresFactory | null): BasicHighScoresFactory_Anon_fetchHighScoresPreload_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_BasicHighScoresFactory_Anon_fetchHighScoresPreload_1();
            this.gameInfo = gameInfo;
            this.preload = preload;
            this.highScoresResultsListener = highScoresResultsListener;
            this.jouter = jouter;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
            do {
                jnn(logUtil).putF(jnn(jnn(this.jouter).commonStrings).START, this, jnn(this.jouter).FETCH); if (JThrowable.pending !== null) break;
                JArrays.putn(jnn(this.jouter).highScoresArray, 0, RecordStoreHighScores.getInstance6(jnn(this.jouter).abeClientInformation, this.gameInfo, jnn(this.jouter).TOP, jnn(this.jouter).PERSONAL_HIGH_SCORES, jnn(this.jouter).SCORES, new ScoreComparator().jinit_ScoreComparator_1(true))); if (JThrowable.pending !== null) break;
                let gameType: GameType | null = jnn(this.gameInfo).getGameType(); if (JThrowable.pending !== null) break;
                let gameTypeFactory: GameTypeFactory | null = GameTypeFactory.getInstance(); if (JThrowable.pending !== null) break;
                let gameInfo2: GameInfo | null = this.gameInfo;
                if (gameType == jnn(gameTypeFactory).SINGLE_PLAYER || gameType == jnn(gameTypeFactory).BOT) { if (JThrowable.pending !== null) break;
                    { const jt = jnn(BasicHighScoresGameInfoFactory.getInstance()).SINGLE_PLAYER_SERVER; if (JThrowable.pending !== null) break; gameInfo2 = jt; }; if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break; if (gameType == jnn(gameTypeFactory).MULTI_PLAYER) { if (JThrowable.pending !== null) break;
                    { const jt = jnn(BasicHighScoresGameInfoFactory.getInstance()).MULTI_PLAYER_SERVER; if (JThrowable.pending !== null) break; gameInfo2 = jt; }; if (JThrowable.pending !== null) break;
                } } if (JThrowable.pending !== null) break;
                JArrays.putn(jnn(this.jouter).highScoresArray, 1, RemoteHighScores.getInstancePreload(jnn(this.jouter).abeClientInformation, jnn(this.jouter).softwareInformation, gameInfo2, jnn(this.jouter).WORLD_TOP_SCORES, jnn(this.jouter).SCORES, jnn(BooleanFactory.getInstance()).FALSE, this.preload)); if (JThrowable.pending !== null) break;
                jnn(logUtil).putF(jnn(jnn(this.jouter).commonStrings).END, this, jnn(this.jouter).FETCH); if (JThrowable.pending !== null) break;
                { const jo = LastFetchHighScoresFactory.getInstance(); const jt = jnn(this.jouter).highScoresArray; if (JThrowable.pending !== null) break; jnn(jo).highScoresArray = jt; }; if (JThrowable.pending !== null) break;
                jnn(this.highScoresResultsListener).setHighScoresArray(jnn(this.jouter).highScoresArray); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                logUtil!.put(this.jouter!.commonStrings!.EXCEPTION, this, this.jouter!.FETCH, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

