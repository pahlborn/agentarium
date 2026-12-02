"""journal/quellen.json: Lesereihenfolge, aktives Journal, fail closed (AG-MON-JOURNAL-002, #146)."""
import json
import tempfile
import unittest
from pathlib import Path

import claude_runtime_events as runtime


class JournalQuellen(unittest.TestCase):
    def mit(self, inhalt):
        alt = runtime.JOURNAL_QUELLEN
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / 'quellen.json'
            p.write_text(json.dumps(inhalt), encoding='utf-8')
            runtime.JOURNAL_QUELLEN = p
            try:
                return runtime.journal_issues()
            finally:
                runtime.JOURNAL_QUELLEN = alt

    def test_datei_im_repo(self):
        issues = runtime.journal_issues()
        self.assertEqual(issues[0], 2)
        self.assertGreater(issues[-1], 2)

    def test_reihenfolge_und_aktiv(self):
        ok = {'schema': 'agentarium.journalquellen.v1',
              'quellen': [{'issue': 2, 'status': 'voll'}, {'issue': 147, 'status': 'aktiv'}]}
        self.assertEqual(self.mit(ok), [2, 147])

    def test_ungueltig_bricht_ab(self):
        schlecht = [
            {'schema': 'x', 'quellen': [{'issue': 2, 'status': 'aktiv'}]},
            {'schema': 'agentarium.journalquellen.v1', 'quellen': []},
            {'schema': 'agentarium.journalquellen.v1',
             'quellen': [{'issue': 147, 'status': 'voll'}, {'issue': 2, 'status': 'aktiv'}]},
            {'schema': 'agentarium.journalquellen.v1',
             'quellen': [{'issue': 2, 'status': 'aktiv'}, {'issue': 147, 'status': 'aktiv'}]},
            {'schema': 'agentarium.journalquellen.v1',
             'quellen': [{'issue': 2, 'status': 'voll'}, {'issue': 147, 'status': 'voll'}]},
            {'schema': 'agentarium.journalquellen.v1', 'quellen': [{'issue': True, 'status': 'aktiv'}]},
        ]
        for inhalt in schlecht:
            with self.assertRaises(ValueError):
                self.mit(inhalt)


if __name__ == '__main__':
    unittest.main()
