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
// import org.allbinary.game.input.mapping.InputToGameKeyMapping
// import org.allbinary.input.motion.button.BasicTouchInputFactory
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings

@global export class PlatformFormInputMappingFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.PlatformFormInputMappingFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PlatformFormInputMappingFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PlatformFormInputMappingFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PlatformFormInputMappingFactory.jclinitDone = true;
        PlatformFormInputMappingFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        PlatformFormInputMappingFactory.jclinit();
        return PlatformFormInputMappingFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        PlatformFormInputMappingFactory.jclinit();
        PlatformFormInputMappingFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PlatformFormInputMappingFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    logUtil: LogUtil | null = null;
    inputToGameKeyMapping: InputToGameKeyMapping | null = null;

    jfields_PlatformFormInputMappingFactory(): void {
    this.logUtil = LogUtil.getInstance();
    this.inputToGameKeyMapping = InputToGameKeyMapping.getNullInstance();
    }

    jinit_PlatformFormInputMappingFactory_0(): PlatformFormInputMappingFactory {
        super.jinit_JObject_0();
        this.jfields_PlatformFormInputMappingFactory();
        return this;
    }
    

    static getInstance(): PlatformFormInputMappingFactory | null {
        if (JThrowable.pending !== null) return null;
        if (PlatformFormInputMappingFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new PlatformFormInputMappingFactory().jinit_PlatformFormInputMappingFactory_0(); if (JThrowable.pending !== null) return null; PlatformFormInputMappingFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<PlatformFormInputMappingFactory | null>(PlatformFormInputMappingFactory.instance);
    }
    

    getOrCreate(): InputToGameKeyMapping | null {
        if (JThrowable.pending !== null) return null;
        do {
            if (this.inputToGameKeyMapping == InputToGameKeyMapping.getNullInstance()) { if (JThrowable.pending !== null) break;
                let pcKeyFactory: PCKeyFactory | null = PCKeyFactory.getInstance(); if (JThrowable.pending !== null) break;
                let inputToGameKeyMapping: InputToGameKeyMapping | null = new InputToGameKeyMapping().jinit_InputToGameKeyMapping_0(); if (JThrowable.pending !== null) break;
                let gameKeyFactory: GameKeyFactory | null = GameKeyFactory.getInstance(); if (JThrowable.pending !== null) break;
                let basicTouchInputFactory: BasicTouchInputFactory | null = BasicTouchInputFactory.getInstance(); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).UP, jnn(pcKeyFactory).DPAD_UP); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).DOWN, jnn(pcKeyFactory).DPAD_DOWN); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).LEFT, jnn(pcKeyFactory).DPAD_LEFT); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).RIGHT, jnn(pcKeyFactory).DPAD_RIGHT); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).KEY_NUM1, jnn(pcKeyFactory).ENTER); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).UP, jnn(basicTouchInputFactory).UP); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).LEFT, jnn(basicTouchInputFactory).LEFT); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).RIGHT, jnn(basicTouchInputFactory).RIGHT); if (JThrowable.pending !== null) break;
                jnn(inputToGameKeyMapping).add(jnn(gameKeyFactory).DOWN, jnn(basicTouchInputFactory).DOWN); if (JThrowable.pending !== null) break;
                this.inputToGameKeyMapping = inputToGameKeyMapping;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return this.inputToGameKeyMapping;
    }
}

