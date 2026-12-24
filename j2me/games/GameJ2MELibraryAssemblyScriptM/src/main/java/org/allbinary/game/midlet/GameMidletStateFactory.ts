// Generated Code Do Not Modify
// package org.allbinary.game.midlet
// import org.allbinary.game.state.GameState
// import org.allbinary.game.state.GameStateFactory
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonLabels

@global export class GameMidletStateFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.midlet.GameMidletStateFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameMidletStateFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameMidletStateFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameMidletStateFactory.jclinitDone = true;
        GameMidletStateFactory.jclinit_INSTANCE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_INSTANCE: GameMidletStateFactory | null = null;
    static get INSTANCE(): GameMidletStateFactory | null {
        GameMidletStateFactory.jclinit();
        return GameMidletStateFactory.jv_INSTANCE;
    }
    static set INSTANCE(value: GameMidletStateFactory | null) {
        GameMidletStateFactory.jclinit();
        GameMidletStateFactory.jv_INSTANCE = value;
    }
    static jclinit_INSTANCE(): void {
        GameMidletStateFactory.jv_INSTANCE = new GameMidletStateFactory().jinit_GameMidletStateFactory_0();
    }
    logUtil: LogUtil | null = null;
    currentGameState: GameState | null = null;

    jfields_GameMidletStateFactory(): void {
    this.logUtil = LogUtil.getInstance();
    this.currentGameState = jnp<GameStateFactory | null>(GameStateFactory.getInstance()).NO_GAME_STATE;
    }
    

    jinit_GameMidletStateFactory_0(): GameMidletStateFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GameMidletStateFactory();
        return this;
    }
    

    static getInstance(): GameMidletStateFactory | null {
        return GameMidletStateFactory.INSTANCE;
    }
    

    getCurrentGameState(): GameState | null {
        return this.currentGameState;
    }
    

    setCurrentGameState(currentGameState: GameState | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).CURRENT)).append(" GameState: ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(currentGameState))), this, "setCurrentGameState"); if (JThrowable.pending !== null) return;
        this.currentGameState = currentGameState;
    }
}

