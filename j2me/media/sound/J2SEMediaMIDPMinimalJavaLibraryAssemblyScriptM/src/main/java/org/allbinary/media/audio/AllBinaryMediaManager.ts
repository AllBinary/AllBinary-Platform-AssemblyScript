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
// package org.allbinary.media.audio
// import java.io.BufferedInputStream
// import java.io.ByteArrayInputStream
// import java.io.IOException
// import java.io.InputStream
// import javax.microedition.media.Manager
// import javax.microedition.media.MediaException
// import javax.microedition.media.Player
// import org.allbinary.TsUtil
// import org.allbinary.audio.AudioContentTypeDataFactory
// import org.allbinary.data.resource.ResourceUtil
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFactory
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings

//J2SEMediaMIDPMinimalJavaLibrary
@global export class AllBinaryMediaManager extends JObject {

    jclassName(): string {
        return "org.allbinary.media.audio.AllBinaryMediaManager";
    }
    @lazy static readonly THIS: string | null = "AllBinaryMediaManagerPC";
    @lazy static readonly CREATE_PLAYER: string | null = "createPlayer";
    

    jinit_AllBinaryMediaManager_0(): AllBinaryMediaManager {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static isMuted(): bool {
        return false;
    }
    

    static setMuted(aMuted: bool): void {
    }
    

    static update(): bool {
        return true;
    }
    

    static init(soundsFactoryInterface: SoundsFactoryInterface | null): void {
        if (JThrowable.pending !== null) return;
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
        let commonString: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
        logUtil!.putF(commonString!.START, AllBinaryMediaManager.THIS, commonString!.INIT); if (JThrowable.pending !== null) return;
        jnp(ProgressCanvasFactory.getInstance()).addNormalPortion(50, "Media Manager"); if (JThrowable.pending !== null) return;
        new Sounds().jinit_Sounds_1(soundsFactoryInterface)!.init(); if (JThrowable.pending !== null) return;
    }
    

    static shutdown(soundsFactoryInterface: SoundsFactoryInterface | null): void {
        if (JThrowable.pending !== null) return;
        new Sounds().jinit_Sounds_1(soundsFactoryInterface)!.stopAll(); if (JThrowable.pending !== null) return;
        new Sounds().jinit_Sounds_1(soundsFactoryInterface)!.closeAll(); if (JThrowable.pending !== null) return;
        jnp<TsUtil | null>(TsUtil.getInstance()).gc(); if (JThrowable.pending !== null) return;
    }
    

    static createPlayer(resource: string | null): Player | null {
        if (JThrowable.pending !== null) return null;
        if (resource != null && Manager.TONE_DEVICE_LOCATOR != null && JString.startsWith1(resource, Manager.TONE_DEVICE_LOCATOR)) { if (JThrowable.pending !== null) return null;
            return AllBinaryMediaManager.createPlayerFromInputStream(new JByteArrayInputStream().jinit_JByteArrayInputStream_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_BYTE_ARRAY), jnp<AudioContentTypeDataFactory | null>(AudioContentTypeDataFactory.getInstance()).MIME_AUDIO_TONE!.getName());
        } else { if (JThrowable.pending !== null) return null; if (jnp<Features | null>(Features.getInstance()).isFeature(jnp<GameFeatureFactory | null>(GameFeatureFactory.getInstance()).SOUND)) { if (JThrowable.pending !== null) return null;
            do {
                let inputStream: JInputStream | null = jnn(ResourceUtil.getInstance()).getResourceAsStream(resource); if (JThrowable.pending !== null) break;
                let bufferedInputStream: JBufferedInputStream | null = new JBufferedInputStream().jinit_JBufferedInputStream_1(inputStream); if (JThrowable.pending !== null) break;
                { const jrv = new PCClipWavPlayer().jinit_PCClipWavPlayer_1(bufferedInputStream); if (JThrowable.pending !== null) break; return jrv; }
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return null;
                let commonString: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
                logUtil!.put(commonString!.EXCEPTION, AllBinaryMediaManager.THIS, AllBinaryMediaManager.CREATE_PLAYER, e); if (JThrowable.pending !== null) return null;
                return NoPlayer.NO_PLAYER;
            } if (JThrowable.pending !== null) return null;
        } else { if (JThrowable.pending !== null) return null;
            return NoPlayer.NO_PLAYER;
        } } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    static createPlayerFromInputStream(stream: JInputStream | null, type: string | null): Player | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new MediaException().jinit_MediaException_1("No Impl")); return null; }
        return null;
    }
    

    static playTone(frequency: i32, time: i32, volume: i32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new MediaException().jinit_MediaException_1("No Impl")); return; }
    }
    

    static isInitialized(): bool {
        return true;
    }
}

