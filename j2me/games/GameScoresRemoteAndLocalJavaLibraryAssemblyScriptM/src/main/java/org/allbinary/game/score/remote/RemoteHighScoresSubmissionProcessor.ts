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
// import org.allbinary.game.GameInfoData
// import org.allbinary.game.configuration.GameConfigurationCentral
// import org.allbinary.game.score.HighScore
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.xmlrpc.XmlRpcAbeClient
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.system.security.crypt.jcehelper.NoCrypt
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.HashtableUtil

@global export class RemoteHighScoresSubmissionProcessor extends JObject implements RemoteHighScoresSubmissionProcessorInterface {

    jclassName(): string {
        return "org.allbinary.game.score.remote.RemoteHighScoresSubmissionProcessor";
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    noCrypt: NoCrypt | null = null;

    jfields_RemoteHighScoresSubmissionProcessor(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.noCrypt = new NoCrypt().jinit_NoCrypt_0();
    }
    

    jinit_RemoteHighScoresSubmissionProcessor_0(): RemoteHighScoresSubmissionProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RemoteHighScoresSubmissionProcessor();
        return this;
    }
    

    process(remoteHighScores: RemoteHighScores | null, abeClientInformation: AbeClientInformationInterface | null, highScore: HighScore | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.logUtil).putF("Begin Remote HighScores Submission", this, jnn(this.commonStrings).PROCESS); if (JThrowable.pending !== null) break;
            let gameInfoData: GameInfoData | null = GameInfoData.getInstance(); if (JThrowable.pending !== null) break;
            let hashtable: ABHashtable | null = jnn(abeClientInformation).toHashtable(); if (JThrowable.pending !== null) break;
            jnn(HashtableUtil.getInstance()).putAll(jnn(jnn(highScore).getGameInfo()).toHashtable(), hashtable); if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(RemoteHighScoresData.getInstance()).CUSTOMER_USER_NAME; if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, "None"); } if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(RemoteHighScoresData.getInstance()).DISPLAY_NAME; const jarg2 = jnn(highScore).getName(); if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(gameInfoData).SOFTWARE_INFORMATION; const jarg2 = JObject.jtoString(jnn(remoteHighScores).getSoftwareInformation()); if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(remoteHighScores).ASCENDING; const jarg2 = JObject.jtoString(jnn(remoteHighScores).getAscending()); if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            let displayInfoSingleton: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(displayInfoSingleton).ORIENTATION; const jarg2 = jnn(BooleanFactory.getInstance()).toStringb(jnn(displayInfoSingleton).isPortrait()); if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(RemoteHighScoresData.getInstance()).GAME_CONFIGURATION; const jarg2 = JObject.jtoString(GameConfigurationCentral.getInstance()); if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(RemoteHighScoresData.getInstance()).SCORE; const jarg2 = JLong.toString1(jnn(highScore).getScore()); if (JThrowable.pending !== null) break; jnn(hashtable).put(jarg1, jarg2); } if (JThrowable.pending !== null) break;
            if (XmlRpcAbeClient.isOnline) { if (JThrowable.pending !== null) break;
                let resultHashtable: ABHashtable | null = changetype<ABHashtable | null>(jnn(new XmlRpcRemoteHighScoresClient().jinit_XmlRpcRemoteHighScoresClient_3(abeClientInformation, "highscoresubmissionservicessl.php", "HighScoreSubmissionService.process")).get_2(hashtable, this.noCrypt)); if (JThrowable.pending !== null) break;
                jnn(remoteHighScores).update(resultHashtable); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

