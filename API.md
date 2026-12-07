# TicTacToe API Documentation

1. `/createGame`

- Method: `GET`
- Parameters:
    - `key` - Unique Lobby Identifier
- Returns:
    - `X` - IF `key IS UNIQUE`, signifying that requestor is first Player.
    - `O` - IF `key IS SUBMITTED THE SECOND TIME`, signifying that requestor is second Player.
    - `[GAME ALREADY STARTED]` - IF `key IS SUBMITTED AFTER SECOND TIME`.

2. `/check`

- Method: `GET`
- Parameters:
    - `key` - Lobby identifier
- Returns:
    - `true` - Lobby already has 2 players.
    - `false` - Lobby doesn't exist or only has 1 player.

3. `/move`

- Method: `GET`
- Parameters:
    - `key` - Lobby identifier
    - `tile` - Either `X` or `Y` depending on the mover.
    - `y` - Ranges from `0 - 2`. Represents the vertical index of the target move.
    - `x` - Ranges from `0 - 2`. Represents the horizontal index of the target move.
- Returns:
    - `[TAKEN]` - If indices indicated were already used.
    - `[0, 0]:[0, 1]:[0, 2]:[1, 0]:[1, 1]:[1, 2]:[2, 0]:[2, 1]:[2, 2]:` - The values inserted to the TicTacToe board, separated by the `:` symbol.
        - The values are determined as `[y, x]`. (Ex. `X at [1, 0]` -> `:::X::::::`)
        - The order of the returned values starts from `y = 0` until `y = 2`.

4. `/board`

- Method: `GET`
- Parameters:
    - `key` - Lobby identifier
- Returns:
    - A string of the current state of the TicTacToe board. Follows the same format as the return of the `/move` endpoint.

5. `/reset`

- Method: `GET`
- Parameters:
    - `key` - Lobby identifier
- Returns:
    - `[EXIT]` - If Lobby identifier has been successfuly removed.
    - `[NO GAME TO RESET]` - If Lobby identifier does not exist
